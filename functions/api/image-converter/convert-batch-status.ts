/**
 * GET /api/image-converter/convert-batch-status?batchId=
 */

import type { Env } from "../../lib/types";
import { jsonError } from "../../lib/types";
import { getDb } from "../../lib/db";
import { requireUser } from "../../lib/auth";
import { canUserAccessApp } from "../../lib/apps";
import { IMAGE_CONVERTER_APP_SLUG } from "../../lib/image-converter/cloudflare-images";
import {
  getBatchProgressForPoll,
  getBatchStagingMeta,
  isBatchStagingExpired,
} from "../../lib/image-converter/batch-staging";

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const auth = await requireUser(context.request, context.env);
  if (auth instanceof Response) return auth;

  const db = getDb(context.env);
  const allowed = await canUserAccessApp(db, auth.id, IMAGE_CONVERTER_APP_SLUG);
  if (!allowed) {
    return jsonError("このアプリへのアクセス権限がありません", 403);
  }

  const batchId = new URL(context.request.url).searchParams.get("batchId")?.trim();
  if (!batchId) {
    return jsonError("batchId が必要です", 400);
  }

  const meta = await getBatchStagingMeta(context.env, batchId);
  if (!meta || meta.user_id !== auth.id) {
    return jsonError("バッチが見つかりません", 404);
  }
  if (isBatchStagingExpired(meta)) {
    return jsonError("バッチの有効期限が切れました", 410);
  }

  const { job, completed, failed, total } = await getBatchProgressForPoll(
    context.env,
    batchId,
    meta
  );

  const doneCount = completed + failed;
  const ready =
    job?.status === "done" || (total > 0 && doneCount >= total);

  return Response.json({
    batchId,
    status: job?.status ?? (ready ? "done" : "pending"),
    total,
    completed,
    failed,
    ready,
    started_at: job?.started_at,
    finished_at: job?.finished_at,
    phase_ms: job?.phase_ms,
  });
};