/**
 * ステージング済みバッチを Hub 側で一括並列変換
 */

import type { Env } from "../types";
import type { SessionUser } from "../types";
import {
  getFileExtension,
  getServerOutputMime,
  type ServerOutputFormat,
} from "./cloudflare-images";
import { mapPool } from "../async-pool";
import {
  buildComputeConvertRequestedByLabel,
  sanitizeComputeConvertFilename,
} from "../compute/audit-label";
import {
  dispatchImageConvertBatch,
  isComputeGatewayConfigured,
  isComputeImageConvertEnabled,
  queryImageConvertCapacity,
  type DispatchImageConvertParams,
} from "../compute/gateway-client";
import { COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE } from "../compute/constants";
import { createComputeJobId } from "../compute/presign-job";
import { convertServerImageViaCloudflareWorker } from "./server-convert-cf";
import {
  batchOutputKey,
  batchStagingInputRelayUrl,
  batchStagingOutputRelayUrl,
  finalizeBatchJobIfComplete,
  getBatchItemStatus,
  getBatchJobState,
  getBatchStagingMeta,
  putBatchItemStatus,
  putBatchJobState,
  readBatchStagedFile,
  summarizeBatchProgress,
  type BatchItemStatus,
  type BatchJobState,
} from "./batch-staging";

export const BATCH_CONVERT_PARALLEL = 16;

export interface StartBatchConvertParams {
  batchId: string;
  hubOrigin: string;
  auth: SessionUser;
  format: ServerOutputFormat;
  quality: number;
  maxEdge: number;
}

export async function tryStartBatchConvertJob(
  env: Env,
  params: StartBatchConvertParams
): Promise<{
  job: BatchJobState;
  meta: import("./batch-staging").BatchStagingMeta;
  isNew: boolean;
} | null> {
  const meta = await getBatchStagingMeta(env, params.batchId);
  if (!meta || meta.user_id !== params.auth.id) return null;

  const existing = await getBatchJobState(env, params.batchId);
  if (existing) {
    return { job: existing, meta, isNew: false };
  }

  const job: BatchJobState = {
    status: "running",
    format: params.format,
    quality: params.quality,
    maxEdge: params.maxEdge,
    started_at: Date.now(),
    total: meta.files.length,
    completed: 0,
    failed: 0,
  };
  await putBatchJobState(env, params.batchId, job);

  await Promise.all(
    meta.files.map((row) =>
      putBatchItemStatus(env, params.batchId, row.index, { state: "pending" })
    )
  );

  return { job, meta, isNew: true };
}

type PlannedComputeJob = {
  index: number;
  name: string;
  jobId: string;
  dispatch: DispatchImageConvertParams;
};

export async function runBatchConvertJob(
  env: Env,
  params: StartBatchConvertParams,
  meta: import("./batch-staging").BatchStagingMeta
): Promise<void> {
  const files = meta.files;
  const useCompute =
    isComputeImageConvertEnabled(env) && isComputeGatewayConfigured(env);

  let completed = 0;
  let failed = 0;

  const requestedAt = new Date().toISOString();
  const requestedByLabel = buildComputeConvertRequestedByLabel(params.auth);

  try {
    if (useCompute) {
      const capacity = await queryImageConvertCapacity(env);
      if (!capacity.ok || !capacity.available) {
        throw new Error(COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE);
      }

      const planned: PlannedComputeJob[] = files.map((row) => {
        const jobId = createComputeJobId();
        return {
          index: row.index,
          name: row.name,
          jobId,
          dispatch: {
            jobId,
            inputGetUrl: batchStagingInputRelayUrl(params.hubOrigin, params.batchId, row.index),
            outputPutUrl: batchStagingOutputRelayUrl(params.hubOrigin, params.batchId, row.index),
            format: params.format,
            quality: params.quality,
            maxEdge: params.maxEdge,
            inputExt: getFileExtension(row.name),
            sourceFilename: sanitizeComputeConvertFilename(row.name),
            requestedByLabel,
            requestedAt,
          },
        };
      });

      await Promise.all(
        planned.map((p) =>
          putBatchItemStatus(env, params.batchId, p.index, { state: "running" })
        )
      );

      const dispatchStarted = Date.now();
      const batch = await dispatchImageConvertBatch(
        env,
        planned.map((p) => p.dispatch),
        { parallel: BATCH_CONVERT_PARALLEL }
      );
      const dispatchMs = Date.now() - dispatchStarted;

      const outcomeByJob = new Map(
        (batch.ok ? batch.results : batch.results ?? []).map((r) => [r.job_id, r])
      );

      const finalizeStarted = Date.now();
      const mime = getServerOutputMime(params.format);
      const verifyResults = await mapPool(planned, BATCH_CONVERT_PARALLEL, async (plan) => {
        const outcome = outcomeByJob.get(plan.jobId);

        try {
          if (!batch.ok && !outcome?.ok) {
            throw new Error(batch.error ?? outcome?.error ?? "dispatch batch failed");
          }
          if (!outcome?.ok) {
            throw new Error(outcome?.error ?? "変換に失敗しました");
          }

          const output = await env.FILES.get(batchOutputKey(params.batchId, plan.index));
          if (!output || output.size === 0) {
            throw new Error("変換結果が見つかりません");
          }

          await putBatchItemStatus(env, params.batchId, plan.index, {
            state: "done",
            mime,
          });
          return { ok: true as const };
        } catch (error) {
          const message =
            error instanceof Error ? error.message : "サーバー変換に失敗しました";
          await putBatchItemStatus(env, params.batchId, plan.index, {
            state: "error",
            error: message,
          });
          return { ok: false as const };
        }
      });
      const finalizeMs = Date.now() - finalizeStarted;

      completed = verifyResults.filter((r) => r.ok).length;
      failed = verifyResults.length - completed;

      const jobBefore = await getBatchJobState(env, params.batchId);
      if (jobBefore) {
        await putBatchJobState(env, params.batchId, {
          ...jobBefore,
          phase_ms: { dispatch_ms: dispatchMs, finalize_ms: finalizeMs },
        });
      }
    } else {
      await mapPool(files, BATCH_CONVERT_PARALLEL, async (row) => {
        await putBatchItemStatus(env, params.batchId, row.index, { state: "running" });
        try {
          const file = await readBatchStagedFile(env, params.batchId, row.index, meta);
          if (!file) throw new Error("ステージングされたファイルが見つかりません");
          const result = await convertServerImageViaCloudflareWorker(
            env,
            file,
            params.format,
            params.quality,
            params.maxEdge
          );
          if (!result.ok) throw new Error(result.error);
          await env.FILES.put(batchOutputKey(params.batchId, row.index), result.body, {
            httpMetadata: { contentType: result.mime },
          });
          await putBatchItemStatus(env, params.batchId, row.index, {
            state: "done",
            mime: result.mime,
          });
          completed += 1;
        } catch (error) {
          const message =
            error instanceof Error ? error.message : "サーバー変換に失敗しました";
          await putBatchItemStatus(env, params.batchId, row.index, {
            state: "error",
            error: message,
          });
          failed += 1;
        }
      });
    }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "バッチ変換の開始に失敗しました";
    await Promise.all(
      files.map((row) =>
        putBatchItemStatus(env, params.batchId, row.index, {
          state: "error",
          error: message,
        })
      )
    );
    failed = files.length;
  } finally {
    const job = await getBatchJobState(env, params.batchId);
    if (job) {
      const metaNow = await getBatchStagingMeta(env, params.batchId);
      if (metaNow) {
        const progress = await summarizeBatchProgress(env, params.batchId, metaNow);
        completed = progress.completed;
        failed = progress.failed;
      }
      await putBatchJobState(env, params.batchId, {
        ...job,
        status: failed > 0 && completed === 0 ? "failed" : "done",
        completed,
        failed,
        finished_at: Date.now(),
      });
    }
  }
}

export async function fetchBatchItemConvertResult(
  env: Env,
  batchId: string,
  index: number
): Promise<
  | { ready: true; mime: string; stream: ReadableStream }
  | { ready: false; status: BatchItemStatus["state"]; error?: string }
> {
  const itemStatus = await getBatchItemStatus(env, batchId, index);
  if (itemStatus?.state === "error") {
    return {
      ready: false,
      status: "error",
      error: itemStatus.error ?? "サーバー変換に失敗しました",
    };
  }

  const output = await env.FILES.get(batchOutputKey(batchId, index));
  if (output && output.size > 0) {
    const mime =
      output.httpMetadata?.contentType ??
      itemStatus?.mime ??
      "application/octet-stream";
    return {
      ready: true,
      mime,
      stream: output.body,
    };
  }

  const meta = await getBatchStagingMeta(env, batchId);
  if (meta) {
    const progress = await summarizeBatchProgress(env, batchId, meta);
    if (progress.completed + progress.failed < progress.total) {
      await finalizeBatchJobIfComplete(env, batchId, meta);
      return { ready: false, status: itemStatus?.state ?? "pending" };
    }
  }

  return {
    ready: false,
    status: "error",
    error: itemStatus?.error ?? "変換結果が見つかりません",
  };
}