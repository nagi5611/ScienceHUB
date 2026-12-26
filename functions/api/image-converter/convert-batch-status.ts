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
  finalizeBatchJobIfComplete,
  getBatchJobState,
  getBatchStagingMeta,
  isBatchStagingExpired,
  summarizeBatchProgress,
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

  let job = await getBatchJobState(context.env, batchId);

  let progress: { completed: number; failed: number; total: number };
  if (job?.status === "done") {
    progress = {
      completed: job.completed,
      failed: job.failed,
      total: job.total,
    };
  } else {
    progress = await summarizeBatchProgress(context.env, batchId, meta);
    if (job) {
      job = (await finalizeBatchJobIfComplete(context.env, batchId, meta)) ?? job;
      if (job.status === "done") {
        progress = {
          completed: job.completed,
          failed: job.failed,
          total: job.total,
        };
      }
    }
  }

  const doneCount = progress.completed + progress.failed;
  const ready =
    job?.status === "done" ||
    (doneCount >= progress.total && progress.total > 0);

  return Response.json({
    batchId,
    status: job?.status ?? (ready ? "done" : "pending"),
    total: progress.total,
    completed: progress.completed,
    failed: progress.failed,
    ready,
    started_at: job?.started_at,
    finished_at: job?.finished_at,
    phase_ms: job?.phase_ms,
  });
};