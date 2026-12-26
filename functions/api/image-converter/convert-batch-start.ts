/**
 * POST /api/image-converter/convert-batch-start
 * ステージング済み全件を Hub 側ワーカーで並列投入（24 件を一度にキュー）
 */

import type { Env } from "../../lib/types";
import { jsonError } from "../../lib/types";
import { getDb } from "../../lib/db";
import { requireUser } from "../../lib/auth";
import { canUserAccessApp } from "../../lib/apps";
import {
  IMAGE_CONVERTER_APP_SLUG,
  parseServerOutputFormat,
} from "../../lib/image-converter/cloudflare-images";
import {
  isComputeGatewayConfigured,
  isComputeImageConvertEnabled,
} from "../../lib/compute/gateway-client";
import { COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE } from "../../lib/compute/constants";
import {
  getBatchStagingMeta,
  isBatchStagingExpired,
} from "../../lib/image-converter/batch-staging";
import {
  BATCH_CONVERT_PARALLEL,
  runBatchConvertJob,
  tryStartBatchConvertJob,
} from "../../lib/image-converter/batch-convert-runner";

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const auth = await requireUser(context.request, context.env);
  if (auth instanceof Response) return auth;

  const db = getDb(context.env);
  const allowed = await canUserAccessApp(db, auth.id, IMAGE_CONVERTER_APP_SLUG);
  if (!allowed) {
    return jsonError("このアプリへのアクセス権限がありません", 403);
  }

  let body: {
    batchId?: string;
    format?: string;
    quality?: number;
    maxEdge?: number;
  };
  try {
    body = await context.request.json();
  } catch {
    return jsonError("JSON が不正です", 400);
  }

  const batchId = body.batchId?.trim();
  const format = parseServerOutputFormat(String(body.format ?? ""));
  if (!batchId || !format) {
    return jsonError("batchId / format が不正です", 400);
  }

  const meta = await getBatchStagingMeta(context.env, batchId);
  if (!meta || meta.user_id !== auth.id) {
    return jsonError("バッチが見つかりません", 404);
  }
  if (isBatchStagingExpired(meta)) {
    return jsonError("バッチの有効期限が切れました", 410);
  }

  const useCompute = isComputeImageConvertEnabled(context.env);
  if (useCompute && !isComputeGatewayConfigured(context.env)) {
    return jsonError(COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE, 503);
  }
  if (!useCompute && !context.env.IMAGE_CONVERTER) {
    return jsonError(
      "サーバー変換は現在利用できません（image-converter Worker 未設定）",
      503
    );
  }

  const quality = Number(body.quality ?? 85);
  const maxEdge = Number(body.maxEdge ?? 0);
  const hubOrigin = new URL(context.request.url).origin;

  const startParams = {
    batchId,
    hubOrigin,
    auth,
    format,
    quality: Number.isFinite(quality) ? quality : 85,
    maxEdge: Number.isFinite(maxEdge) ? maxEdge : 0,
  };

  const started = await tryStartBatchConvertJob(context.env, startParams);
  if (!started) {
    return jsonError("バッチが見つかりません", 404);
  }

  if (started.isNew) {
    context.waitUntil(runBatchConvertJob(context.env, startParams, started.meta));
  }

  return Response.json({
    ok: true,
    batchId,
    status: started.job.status,
    parallel: BATCH_CONVERT_PARALLEL,
    total: meta.files.length,
    files: meta.files.map((f) => ({ index: f.index, name: f.name })),
  });
};