/**
 * ステージング済みバッチの 1 枚を変換（バイナリ応答）
 */

import type { Env } from "../../lib/types";
import { jsonError } from "../../lib/types";
import { getDb } from "../../lib/db";
import { requireUser } from "../../lib/auth";
import { canUserAccessApp } from "../../lib/apps";
import {
  IMAGE_CONVERTER_APP_SLUG,
  isServerConvertFile,
  parseServerOutputFormat,
} from "../../lib/image-converter/cloudflare-images";
import {
  buildComputeConvertRequestedByLabel,
  sanitizeComputeConvertFilename,
} from "../../lib/compute/audit-label";
import {
  isComputeGatewayConfigured,
  isComputeImageConvertEnabled,
} from "../../lib/compute/gateway-client";
import { COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE } from "../../lib/compute/constants";
import { convertBatchStagedImageViaCompute } from "../../lib/compute/dispatch-image";
import { convertServerImageViaCloudflareWorker } from "../../lib/image-converter/server-convert-cf";
import {
  getBatchStagingMeta,
  isBatchStagingExpired,
} from "../../lib/image-converter/batch-staging";

/** POST /api/image-converter/convert-batch-item */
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
    index?: number;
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
  const index = Number(body.index);
  const format = parseServerOutputFormat(String(body.format ?? ""));
  if (!batchId || !Number.isInteger(index) || index < 0 || !format) {
    return jsonError("batchId / index / format が不正です", 400);
  }

  const meta = await getBatchStagingMeta(context.env, batchId);
  if (!meta || meta.user_id !== auth.id) {
    return jsonError("バッチが見つかりません", 404);
  }
  if (isBatchStagingExpired(meta)) {
    return jsonError("バッチの有効期限が切れました", 410);
  }

  const row = meta.files.find((f) => f.index === index);
  if (!row) {
    return jsonError("ステージングされたファイルが見つかりません", 404);
  }
  if (!isServerConvertFile(row.name, row.content_type)) {
    return jsonError("この API で変換できる形式ではありません", 400);
  }

  const useCompute = isComputeImageConvertEnabled(context.env);
  if (useCompute && !isComputeGatewayConfigured(context.env)) {
    return jsonError(COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE, 503);
  }

  const quality = Number(body.quality ?? 85);
  const maxEdge = Number(body.maxEdge ?? 0);
  const hubOrigin = new URL(context.request.url).origin;

  if (useCompute) {
    const result = await convertBatchStagedImageViaCompute(
      context.env,
      {
        batchId,
        index,
        sourceFilename: sanitizeComputeConvertFilename(row.name),
        format,
        quality: Number.isFinite(quality) ? quality : 85,
        maxEdge: Number.isFinite(maxEdge) ? maxEdge : 0,
        requestedByLabel: buildComputeConvertRequestedByLabel(auth),
        requestedAt: new Date().toISOString(),
      },
      hubOrigin
    );
    if (!result.ok) {
      return jsonError(result.error, result.status);
    }
    return new Response(result.body, {
      headers: {
        "Content-Type": result.mime,
        "Cache-Control": "private, no-store",
      },
    });
  }

  const result = await convertServerImageViaCloudflareWorker(
    context.env,
    file,
    format,
    Number.isFinite(quality) ? quality : 85,
    Number.isFinite(maxEdge) ? maxEdge : 0
  );
  if (!result.ok) {
    return jsonError(result.error, result.status);
  }
  return new Response(result.body, {
    headers: {
      "Content-Type": result.mime,
      "Cache-Control": "private, no-store",
    },
  });
};