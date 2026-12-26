/**
 * ステージング済みバッチを Hub 側で一括並列変換（枚数分の同期 HTTP をクライアントに載せない）
 */

import type { Env } from "../types";
import type { SessionUser } from "../types";
import {
  getServerOutputMime,
  type ServerOutputFormat,
} from "./cloudflare-images";
import { mapPool } from "../async-pool";
import {
  buildComputeConvertRequestedByLabel,
  sanitizeComputeConvertFilename,
} from "../compute/audit-label";
import {
  isComputeGatewayConfigured,
  isComputeImageConvertEnabled,
} from "../compute/gateway-client";
import { convertBatchStagedImageViaCompute } from "../compute/dispatch-image";
import { convertServerImageViaCloudflareWorker } from "./server-convert-cf";
import {
  batchItemStatusKey,
  batchJobKey,
  batchOutputKey,
  getBatchItemStatus,
  getBatchJobState,
  getBatchStagingMeta,
  putBatchItemStatus,
  putBatchJobState,
  readBatchStagedFile,
  type BatchItemStatus,
  type BatchJobState,
} from "./batch-staging";

/** Compute Agent のコア数に合わせる（A16 = 16） */
export const BATCH_CONVERT_PARALLEL = 16;

export interface StartBatchConvertParams {
  batchId: string;
  hubOrigin: string;
  auth: SessionUser;
  format: ServerOutputFormat;
  quality: number;
  maxEdge: number;
}

/** 変換ジョブを登録（既に running / done なら false） */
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

  try {
    await mapPool(files, BATCH_CONVERT_PARALLEL, async (row) => {
      await putBatchItemStatus(env, params.batchId, row.index, {
        state: "running",
      });

      try {
        let mime = getServerOutputMime(params.format);
        let body: ArrayBuffer;

        if (useCompute) {
          const result = await convertBatchStagedImageViaCompute(
            env,
            {
              batchId: params.batchId,
              index: row.index,
              sourceFilename: sanitizeComputeConvertFilename(row.name),
              format: params.format,
              quality: params.quality,
              maxEdge: params.maxEdge,
              requestedByLabel: buildComputeConvertRequestedByLabel(params.auth),
              requestedAt: new Date().toISOString(),
            },
            params.hubOrigin
          );
          if (!result.ok) {
            throw new Error(result.error);
          }
          body = result.body;
          mime = result.mime;
        } else {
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
          body = result.body;
          mime = result.mime;
        }

        await env.FILES.put(batchOutputKey(params.batchId, row.index), body, {
          httpMetadata: { contentType: mime },
        });
        await putBatchItemStatus(env, params.batchId, row.index, {
          state: "done",
          mime,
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

      const job = await getBatchJobState(env, params.batchId);
      if (job) {
        await putBatchJobState(env, params.batchId, {
          ...job,
          completed,
          failed,
        });
      }
    });
  } finally {
    const job = await getBatchJobState(env, params.batchId);
    if (job) {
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

/** クライアントが 1 枚分の結果を取得（変換中は null） */
export async function fetchBatchItemConvertResult(
  env: Env,
  batchId: string,
  index: number
): Promise<
  | { ready: true; body: ArrayBuffer; mime: string }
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
    return { ready: true, body: await output.arrayBuffer(), mime };
  }

  const job = await getBatchJobState(env, batchId);
  if (!job || job.status === "running" || itemStatus?.state === "pending" || itemStatus?.state === "running") {
    return { ready: false, status: itemStatus?.state ?? "pending" };
  }

  return {
    ready: false,
    status: "error",
    error: itemStatus?.error ?? "変換結果が見つかりません",
  };
}