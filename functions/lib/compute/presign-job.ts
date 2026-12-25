/**
 * Compute ジョブ用 R2 キー・presigned URL
 */

import type { Env } from "../types";
import { createId } from "../types";
import { isR2PresignConfigured, presignGetObject, presignPutObject } from "../r2-presign";
import { COMPUTE_IMAGE_DISPATCH_TIMEOUT_SEC, COMPUTE_JOB_R2_PREFIX } from "./constants";

export function createComputeJobId(): string {
  return createId("cj");
}

export function computeJobInputKey(jobId: string): string {
  return `${COMPUTE_JOB_R2_PREFIX}${jobId}/input`;
}

export function computeJobOutputKey(jobId: string): string {
  return `${COMPUTE_JOB_R2_PREFIX}${jobId}/output`;
}

export interface ComputeJobPresignUrls {
  jobId: string;
  inputKey: string;
  outputKey: string;
  inputGetUrl: string;
  outputPutUrl: string;
}

/** Agent 向けは常に Hub リレー（R2 presign は HPC からの GET で欠損することがある） */
export function resolveComputeJobRelayUrls(
  jobId: string,
  hubOrigin: string
): ComputeJobPresignUrls {
  const base = hubOrigin.replace(/\/$/, "");
  const inputKey = computeJobInputKey(jobId);
  const outputKey = computeJobOutputKey(jobId);
  return {
    jobId,
    inputKey,
    outputKey,
    inputGetUrl: `${base}/api/compute/agent/jobs/${encodeURIComponent(jobId)}/input`,
    outputPutUrl: `${base}/api/compute/agent/jobs/${encodeURIComponent(jobId)}/output`,
  };
}

/** @deprecated 新規ジョブは resolveComputeJobRelayUrls を使用 */
export async function resolveComputeJobUrls(
  env: Env,
  jobId: string,
  hubOrigin: string,
  options?: { outputContentType?: string }
): Promise<ComputeJobPresignUrls> {
  if (!isR2PresignConfigured(env)) {
    return resolveComputeJobRelayUrls(jobId, hubOrigin);
  }
  return presignComputeJobUrls(env, jobId, options);
}

/** Agent が入出力に使う presigned URL を発行 */
export async function presignComputeJobUrls(
  env: Env,
  jobId: string,
  options?: { outputContentType?: string }
): Promise<ComputeJobPresignUrls> {
  if (!isR2PresignConfigured(env)) {
    throw new Error("R2 presigned URL 用の設定が不足しています");
  }
  const expiresSec = COMPUTE_IMAGE_DISPATCH_TIMEOUT_SEC + 60;
  const inputKey = computeJobInputKey(jobId);
  const outputKey = computeJobOutputKey(jobId);
  const inputGetUrl = await presignGetObject(env, inputKey, { expiresSec });
  const outputPutUrl = await presignPutObject(env, outputKey, {
    expiresSec,
    query: options?.outputContentType
      ? { "Content-Type": options.outputContentType }
      : undefined,
  });
  return { jobId, inputKey, outputKey, inputGetUrl, outputPutUrl };
}

/** 一時ジョブオブジェクトを削除 */
export async function deleteComputeJobObjects(
  env: Env,
  inputKey: string,
  outputKey: string
): Promise<void> {
  const tasks: Array<Promise<unknown>> = [];
  if (inputKey) {
    tasks.push(env.FILES.delete(inputKey).catch(() => undefined));
  }
  if (outputKey) {
    tasks.push(env.FILES.delete(outputKey).catch(() => undefined));
  }
  await Promise.all(tasks);
}