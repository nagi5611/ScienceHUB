/**
 * PUT /api/compute/agent/jobs/:jobId/output — R2 出力（presign 未設定時の Agent 用）
 */

import type { Env } from "../../../../../lib/types";
import { jsonError } from "../../../../../lib/types";
import { getDb } from "../../../../../lib/db";
import { authenticateComputeNodeToken } from "../../../../../lib/compute/nodes";
import { readBearerToken } from "../../../../../lib/compute/tokens";
import { computeJobOutputKey } from "../../../../../lib/compute/presign-job";

/** ジョブ出力を R2 に保存 */
export const onRequestPut: PagesFunction<Env> = async (context) => {
  const token = readBearerToken(context.request);
  const db = getDb(context.env);
  if (!token || !(await authenticateComputeNodeToken(db, token))) {
    return jsonError("認証に失敗しました", 401);
  }

  const raw = context.params.jobId;
  const jobId = (Array.isArray(raw) ? raw[0] : raw)?.trim();
  if (!jobId) {
    return jsonError("jobId が不正です", 400);
  }

  const contentType = context.request.headers.get("Content-Type") ?? "application/octet-stream";
  await context.env.FILES.put(computeJobOutputKey(jobId), context.request.body!, {
    httpMetadata: { contentType },
  });

  return Response.json({ ok: true });
};