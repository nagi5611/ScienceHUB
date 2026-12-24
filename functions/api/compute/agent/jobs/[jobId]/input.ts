/**
 * GET /api/compute/agent/jobs/:jobId/input — R2 入力（presign 未設定時の Agent 用）
 */

import type { Env } from "../../../../../lib/types";
import { jsonError } from "../../../../../lib/types";
import { authenticateComputeNodeToken } from "../../../../../lib/compute/nodes";
import { readBearerToken } from "../../../../../lib/compute/tokens";
import { getDb } from "../../../../../lib/db";
import { computeJobInputKey } from "../../../../../lib/compute/presign-job";

/** ジョブ入力をストリーム返却 */
export const onRequestGet: PagesFunction<Env> = async (context) => {
  const db = getDb(context.env);
  const token = readBearerToken(context.request);
  if (!token || !(await authenticateComputeNodeToken(db, token))) {
    return jsonError("認証に失敗しました", 401);
  }

  const raw = context.params.jobId;
  const jobId = (Array.isArray(raw) ? raw[0] : raw)?.trim();
  if (!jobId) {
    return jsonError("jobId が不正です", 400);
  }

  const object = await context.env.FILES.get(computeJobInputKey(jobId));
  if (!object) {
    return jsonError("入力が見つかりません", 404);
  }

  const bytes = await object.arrayBuffer();
  if (!bytes.byteLength) {
    return jsonError("入力が空です", 502);
  }
  if (object.size > 0 && bytes.byteLength !== object.size) {
    return jsonError("入力サイズが一致しません", 502);
  }

  return new Response(bytes, {
    headers: {
      "Content-Type": object.httpMetadata?.contentType ?? "application/octet-stream",
      "Content-Length": String(bytes.byteLength),
      "Cache-Control": "private, no-store",
    },
  });
};