/**
 * PUT /api/compute/agent/batch/:batchId/output/:index — バッチ変換結果を直接 R2 へ（Hub コピー省略）
 */

import type { Env } from "../../../../../../lib/types";
import { jsonError } from "../../../../../../lib/types";
import { authenticateComputeNodeToken } from "../../../../../../lib/compute/nodes";
import { readBearerToken } from "../../../../../../lib/compute/tokens";
import { getDb } from "../../../../../../lib/db";
import {
  batchOutputKey,
  bumpBatchJobCompleted,
  putBatchItemStatus,
} from "../../../../../../lib/image-converter/batch-staging";

export const onRequestPut: PagesFunction<Env> = async (context) => {
  const token = readBearerToken(context.request);
  const db = getDb(context.env);
  if (!token || !(await authenticateComputeNodeToken(db, token))) {
    return jsonError("認証に失敗しました", 401);
  }

  const rawBatch = context.params.batchId;
  const batchId = (Array.isArray(rawBatch) ? rawBatch[0] : rawBatch)?.trim();
  const rawIndex = context.params.index;
  const index = Number(Array.isArray(rawIndex) ? rawIndex[0] : rawIndex);
  if (!batchId || !Number.isInteger(index) || index < 0) {
    return jsonError("batchId / index が不正です", 400);
  }

  const body = context.request.body;
  if (!body) {
    return jsonError("body が空です", 400);
  }

  const contentType = context.request.headers.get("Content-Type") ?? "application/octet-stream";
  await context.env.FILES.put(batchOutputKey(batchId, index), body, {
    httpMetadata: { contentType },
  });

  const mime = contentType.split(";")[0]?.trim() || "image/jpeg";
  await putBatchItemStatus(context.env, batchId, index, {
    state: "done",
    mime,
  });
  await bumpBatchJobCompleted(context.env, batchId);

  return Response.json({ ok: true });
};