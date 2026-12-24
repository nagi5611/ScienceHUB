/**
 * ステージングバッチの削除
 */

import type { Env } from "../../lib/types";
import { jsonError } from "../../lib/types";
import { getDb } from "../../lib/db";
import { requireUser } from "../../lib/auth";
import { canUserAccessApp } from "../../lib/apps";
import { IMAGE_CONVERTER_APP_SLUG } from "../../lib/image-converter/cloudflare-images";
import {
  deleteBatchStaging,
  getBatchStagingMeta,
} from "../../lib/image-converter/batch-staging";

/** POST /api/image-converter/convert-batch-discard */
export const onRequestPost: PagesFunction<Env> = async (context) => {
  const auth = await requireUser(context.request, context.env);
  if (auth instanceof Response) return auth;

  const db = getDb(context.env);
  const allowed = await canUserAccessApp(db, auth.id, IMAGE_CONVERTER_APP_SLUG);
  if (!allowed) {
    return jsonError("このアプリへのアクセス権限がありません", 403);
  }

  let body: { batchId?: string };
  try {
    body = await context.request.json();
  } catch {
    return jsonError("JSON が不正です", 400);
  }

  const batchId = body.batchId?.trim();
  if (!batchId) {
    return jsonError("batchId が必要です", 400);
  }

  const meta = await getBatchStagingMeta(context.env, batchId);
  if (!meta || meta.user_id !== auth.id) {
    return jsonError("バッチが見つかりません", 404);
  }

  await deleteBatchStaging(context.env, batchId, meta);
  return Response.json({ ok: true });
};