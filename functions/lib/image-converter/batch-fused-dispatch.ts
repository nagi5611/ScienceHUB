/**
 * R2 PUT 完了ごとに即 compute dispatch（全 PUT 待ち後の一括 dispatch を避ける）
 */

import type { Env } from "../types";
import {
  buildComputeConvertRequestedByLabel,
  sanitizeComputeConvertFilename,
} from "../compute/audit-label";
import {
  dispatchImageConvertJob,
  isComputeGatewayConfigured,
  isComputeImageConvertEnabled,
  queryImageConvertCapacity,
} from "../compute/gateway-client";
import { COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE } from "../compute/constants";
import { createComputeJobId } from "../compute/presign-job";
import { getFileExtension, getServerOutputMime } from "./cloudflare-images";
import {
  batchInputKey,
  batchStagingInputRelayUrl,
  batchStagingOutputRelayUrl,
  getBatchJobState,
  getBatchStagingMeta,
  putBatchItemStatus,
  putBatchJobState,
  summarizeBatchProgress,
  type BatchStagingMeta,
} from "./batch-staging";
import { mapPool } from "../async-pool";
import type { StartBatchConvertParams } from "./batch-convert-runner";
import { BATCH_CONVERT_PARALLEL } from "./batch-convert-runner";

export async function runFusedUploadAndDispatch(
  env: Env,
  params: StartBatchConvertParams,
  meta: BatchStagingMeta,
  files: File[]
): Promise<void> {
  const useCompute =
    isComputeImageConvertEnabled(env) && isComputeGatewayConfigured(env);
  if (!useCompute) {
    return;
  }

  const capacity = await queryImageConvertCapacity(env);
  if (!capacity.ok || !capacity.available) {
    throw new Error(COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE);
  }

  const dispatchStarted = Date.now();
  const requestedByLabel = buildComputeConvertRequestedByLabel(params.auth);

  const outcomes = await mapPool(files, BATCH_CONVERT_PARALLEL, async (file, index) => {
    const row = meta.files[index];
    if (!row) throw new Error("missing meta row");

    const body =
      typeof file.stream === "function" ? file.stream() : await file.arrayBuffer();
    await env.FILES.put(batchInputKey(params.batchId, index), body, {
      httpMetadata: {
        contentType: file.type || "application/octet-stream",
      },
    });

    const jobId = createComputeJobId();
    const requestedAt = new Date().toISOString();
    await putBatchItemStatus(env, params.batchId, index, { state: "running" });

    const dispatched = await dispatchImageConvertJob(env, {
      jobId,
      inputGetUrl: batchStagingInputRelayUrl(params.hubOrigin, params.batchId, index),
      outputPutUrl: batchStagingOutputRelayUrl(params.hubOrigin, params.batchId, index),
      format: params.format,
      quality: params.quality,
      maxEdge: params.maxEdge,
      inputExt: getFileExtension(row.name),
      sourceFilename: sanitizeComputeConvertFilename(row.name),
      requestedByLabel,
      requestedAt,
    });

    if (!dispatched.ok) {
      await putBatchItemStatus(env, params.batchId, index, {
        state: "error",
        error: dispatched.error,
      });
      return { ok: false as const };
    }

    void getServerOutputMime(params.format);
    return { ok: true as const };
  });

  const dispatchMs = Date.now() - dispatchStarted;
  const completed = outcomes.filter((r) => r.ok).length;
  const failed = outcomes.length - completed;

  const jobBefore = await getBatchJobState(env, params.batchId);
  const metaNow = await getBatchStagingMeta(env, params.batchId);
  let progress = { completed, failed };
  if (metaNow) {
    progress = await summarizeBatchProgress(env, params.batchId, metaNow);
  }

  if (jobBefore) {
    await putBatchJobState(env, params.batchId, {
      ...jobBefore,
      status: progress.failed > 0 && progress.completed === 0 ? "failed" : "done",
      completed: progress.completed,
      failed: progress.failed,
      finished_at: Date.now(),
      phase_ms: { dispatch_ms: dispatchMs, finalize_ms: 0 },
    });
  }
}