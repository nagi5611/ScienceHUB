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

/** バッチステージング入力の Agent リレー URL */
export function batchStagingInputRelayUrl(
  hubOrigin: string,
  batchId: string,
  index: number
): string {
  const base = hubOrigin.replace(/\/$/, "");
  return `${base}/api/compute/agent/batch/${encodeURIComponent(batchId)}/input/${index}`;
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

export async function deleteBatchStaging(env: Env, batchId: string, meta: BatchStagingMeta): Promise<void> {
  const keys = [batchMetaKey(batchId), ...meta.files.map((f) => batchInputKey(batchId, f.index))];
  await Promise.all(keys.map((key) => env.FILES.delete(key)));
}