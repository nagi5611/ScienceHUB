/**
 * 画像変換バッチ — R2 上の一時ステージング
 */

import type { Env } from "../types";
import { createId } from "../types";

const BATCH_PREFIX = "image-converter-batch/";

export const BATCH_STAGING_TTL_MS = 1000 * 60 * 60 * 2;

export function createImageConverterBatchId(): string {
  return createId("ib");
}

export function batchMetaKey(batchId: string): string {
  return `${BATCH_PREFIX}${batchId}/meta.json`;
}

export function batchInputKey(batchId: string, index: number): string {
  return `${BATCH_PREFIX}${batchId}/in/${index}`;
}

export function batchOutputKey(batchId: string, index: number): string {
  return `${BATCH_PREFIX}${batchId}/out/${index}`;
}

export function batchJobKey(batchId: string): string {
  return `${BATCH_PREFIX}${batchId}/job.json`;
}

export function batchItemStatusKey(batchId: string, index: number): string {
  return `${BATCH_PREFIX}${batchId}/status/${index}.json`;
}

export type BatchJobStatus = "running" | "done" | "failed";

export interface BatchJobPhaseTimings {
  dispatch_ms?: number;
  finalize_ms?: number;
}

export interface BatchJobState {
  status: BatchJobStatus;
  format: string;
  quality: number;
  maxEdge: number;
  started_at: number;
  finished_at?: number;
  total: number;
  completed: number;
  failed: number;
  phase_ms?: BatchJobPhaseTimings;
}

export type BatchItemState = "pending" | "running" | "done" | "error";

export interface BatchItemStatus {
  state: BatchItemState;
  mime?: string;
  error?: string;
}

/** バッチステージング入力の Agent リレー URL */
export function batchStagingInputRelayUrl(
  hubOrigin: string,
  batchId: string,
  index: number
): string {
  const base = hubOrigin.replace(/\/$/, "");
  return `${base}/api/compute/agent/batch/${encodeURIComponent(batchId)}/input/${index}`;
}

export function batchStagingOutputRelayUrl(
  hubOrigin: string,
  batchId: string,
  index: number
): string {
  const base = hubOrigin.replace(/\/$/, "");
  return `${base}/api/compute/agent/batch/${encodeURIComponent(batchId)}/output/${index}`;
}

export interface BatchStagingMeta {
  user_id: string;
  created_at: number;
  files: Array<{ index: number; name: string; content_type: string }>;
}

export async function putBatchStagingMeta(
  env: Env,
  batchId: string,
  meta: BatchStagingMeta
): Promise<void> {
  await env.FILES.put(batchMetaKey(batchId), JSON.stringify(meta), {
    httpMetadata: { contentType: "application/json" },
  });
}

export async function getBatchStagingMeta(
  env: Env,
  batchId: string
): Promise<BatchStagingMeta | null> {
  const obj = await env.FILES.get(batchMetaKey(batchId));
  if (!obj) return null;
  try {
    return JSON.parse(await obj.text()) as BatchStagingMeta;
  } catch {
    return null;
  }
}

/** バッチが期限切れか */
export function isBatchStagingExpired(meta: BatchStagingMeta): boolean {
  return Date.now() - meta.created_at > BATCH_STAGING_TTL_MS;
}

export async function readBatchStagedFile(
  env: Env,
  batchId: string,
  index: number,
  meta: BatchStagingMeta
): Promise<File | null> {
  const row = meta.files.find((f) => f.index === index);
  if (!row) return null;
  const obj = await env.FILES.get(batchInputKey(batchId, index));
  if (!obj) return null;
  const buf = await obj.arrayBuffer();
  return new File([buf], row.name, { type: row.content_type || "application/octet-stream" });
}

export async function getBatchJobState(
  env: Env,
  batchId: string
): Promise<BatchJobState | null> {
  const obj = await env.FILES.get(batchJobKey(batchId));
  if (!obj) return null;
  try {
    return JSON.parse(await obj.text()) as BatchJobState;
  } catch {
    return null;
  }
}

export async function putBatchJobState(
  env: Env,
  batchId: string,
  state: BatchJobState
): Promise<void> {
  await env.FILES.put(batchJobKey(batchId), JSON.stringify(state), {
    httpMetadata: { contentType: "application/json" },
  });
}

export async function getBatchItemStatus(
  env: Env,
  batchId: string,
  index: number
): Promise<BatchItemStatus | null> {
  const obj = await env.FILES.get(batchItemStatusKey(batchId, index));
  if (!obj) return null;
  try {
    return JSON.parse(await obj.text()) as BatchItemStatus;
  } catch {
    return null;
  }
}

export async function putBatchItemStatus(
  env: Env,
  batchId: string,
  index: number,
  status: BatchItemStatus
): Promise<void> {
  await env.FILES.put(batchItemStatusKey(batchId, index), JSON.stringify(status), {
    httpMetadata: { contentType: "application/json" },
  });
}

/** 出力 R2 / 各 item ステータスから進捗を集計（job.json が古くても正確） */
export async function summarizeBatchProgress(
  env: Env,
  batchId: string,
  meta: BatchStagingMeta
): Promise<{ completed: number; failed: number; total: number }> {
  const total = meta.files.length;
  const job = await getBatchJobState(env, batchId);
  if (job?.status === "done") {
    return { completed: job.completed, failed: job.failed, total: job.total };
  }

  const outputsListed = await env.FILES.list({
    prefix: `${BATCH_PREFIX}${batchId}/out/`,
    limit: Math.max(total + 4, 32),
  });
  const outputCount = outputsListed.objects.filter((o) => o.size > 0).length;

  let failed = 0;
  await Promise.all(
    meta.files.map(async (row) => {
      const item = await getBatchItemStatus(env, batchId, row.index);
      if (item?.state === "error") failed += 1;
    })
  );

  let completed = Math.min(total, outputCount);
  if (job && job.completed > completed) {
    completed = job.completed;
  }

  return { completed, failed, total };
}

export async function finalizeBatchJobIfComplete(
  env: Env,
  batchId: string,
  meta: BatchStagingMeta
): Promise<BatchJobState | null> {
  const job = await getBatchJobState(env, batchId);
  if (!job) return null;

  const progress = await summarizeBatchProgress(env, batchId, meta);
  const doneCount = progress.completed + progress.failed;
  if (doneCount < progress.total) {
    if (
      job.completed !== progress.completed ||
      job.failed !== progress.failed
    ) {
      await putBatchJobState(env, batchId, {
        ...job,
        completed: progress.completed,
        failed: progress.failed,
      });
    }
    return job;
  }

  const next: BatchJobState = {
    ...job,
    completed: progress.completed,
    failed: progress.failed,
    status: progress.failed > 0 && progress.completed === 0 ? "failed" : "done",
    finished_at: job.finished_at ?? Date.now(),
  };
  if (job.status !== next.status || job.completed !== next.completed) {
    await putBatchJobState(env, batchId, next);
  }
  return next;
}

export async function deleteBatchStaging(env: Env, batchId: string, meta: BatchStagingMeta): Promise<void> {
  const keys = [
    batchMetaKey(batchId),
    batchJobKey(batchId),
    ...meta.files.flatMap((f) => [
      batchInputKey(batchId, f.index),
      batchOutputKey(batchId, f.index),
      batchItemStatusKey(batchId, f.index),
    ]),
  ];
  await Promise.all(keys.map((key) => env.FILES.delete(key)));
}