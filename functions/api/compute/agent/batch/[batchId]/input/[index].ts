/**
 * GET /api/compute/agent/batch/:batchId/input/:index
 * ステージング済みバッチ入力（再 R2 コピーなしで Agent が取得）
 */

import type { Env } from "../../../../../../lib/types";
import { jsonError } from "../../../../../../lib/types";
import { authenticateComputeNodeToken } from "../../../../../../lib/compute/nodes";
import { readBearerToken } from "../../../../../../lib/compute/tokens";
import { getDb } from "../../../../../../lib/db";
import { batchInputKey } from "../../../../../../lib/image-converter/batch-staging";
import { r2ObjectStreamResponse } from "../../../../../../lib/storage/r2-object-response";

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const db = getDb(context.env);
  const token = readBearerToken(context.request);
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

  const object = await context.env.FILES.get(batchInputKey(batchId, index));
  if (!object) {
    return jsonError("入力が見つかりません", 404);
  }

  const response = r2ObjectStreamResponse(object);
  if (response.status === 502) {
    return jsonError("入力が空です", 502);
  }
  return response;
};