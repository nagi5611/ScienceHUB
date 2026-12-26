/**
 * サーバー変換バッチ — 全ファイルを R2 にステージング（変換は convert-batch-item で並列実行）
 */

import type { Env } from "../../lib/types";
import { jsonError } from "../../lib/types";
import { getDb } from "../../lib/db";
import { requireUser } from "../../lib/auth";
import { canUserAccessApp } from "../../lib/apps";
import {
  IMAGE_CONVERTER_APP_SLUG,
  MAX_SERVER_CONVERT_BYTES,
  isServerConvertFile,
} from "../../lib/image-converter/cloudflare-images";
import { mapPool } from "../../lib/async-pool";
import {
  batchInputKey,
  createImageConverterBatchId,
  putBatchStagingMeta,
  type BatchStagingMeta,
} from "../../lib/image-converter/batch-staging";
import { parseBatchOutputFormat } from "../../lib/image-converter/batch-ndjson";
import {
  isComputeGatewayConfigured,
  isComputeImageConvertEnabled,
} from "../../lib/compute/gateway-client";
import { COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE } from "../../lib/compute/constants";
import { runFusedUploadAndDispatch } from "../../lib/image-converter/batch-fused-dispatch";
import {
  runBatchConvertJob,
  tryStartBatchConvertJob,
} from "../../lib/image-converter/batch-convert-runner";

/** 一括アップロード時の R2 PUT 並列（A16 コア数に合わせる） */
const UPLOAD_PARALLEL = 24;

/** POST /api/image-converter/convert-batch */
export const onRequestPost: PagesFunction<Env> = async (context) => {
  const auth = await requireUser(context.request, context.env);
  if (auth instanceof Response) return auth;

  const db = getDb(context.env);
  const allowed = await canUserAccessApp(db, auth.id, IMAGE_CONVERTER_APP_SLUG);
  if (!allowed) {
    return jsonError("このアプリへのアクセス権限がありません", 403);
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

  let formData: FormData;
  try {
    formData = await context.request.formData();
  } catch {
    return jsonError("フォームデータの解析に失敗しました", 400);
  }

  const files = formData
    .getAll("file")
    .filter((entry): entry is File => entry instanceof File && entry.size > 0);

  if (files.length === 0) {
    return jsonError("file を 1 件以上指定してください", 400);
  }

  const format = parseBatchOutputFormat(String(formData.get("format") ?? ""));
  if (!format) {
    return jsonError("出力形式が不正です", 400);
  }

  let totalBytes = 0;
  for (let i = 0; i < files.length; i += 1) {
    const file = files[i]!;
    if (file.size > MAX_SERVER_CONVERT_BYTES) {
      return jsonError(
        `「${file.name}」は ${Math.round(MAX_SERVER_CONVERT_BYTES / (1024 * 1024))}MB 上限を超えています`,
        400
      );
    }
    if (!isServerConvertFile(file.name, file.type)) {
      return jsonError(`「${file.name}」はサーバー変換対象ではありません`, 400);
    }
    totalBytes += file.size;
  }

  const batchId = createImageConverterBatchId();
  const meta: BatchStagingMeta = {
    user_id: auth.id,
    created_at: Date.now(),
    files: files.map((file, index) => ({
      index,
      name: file.name,
      content_type: file.type || "application/octet-stream",
    })),
  };

  try {
    await putBatchStagingMeta(context.env, batchId, meta);
  } catch {
    return jsonError("ファイルの受信に失敗しました", 500);
  }

  const quality = Number(formData.get("quality") ?? 85);
  const maxEdge = Number(formData.get("maxEdge") ?? 0);
  const hubOrigin = new URL(context.request.url).origin;
  let convertStarted = false;

  const startParams = {
    batchId,
    hubOrigin,
    auth,
    format,
    quality: Number.isFinite(quality) ? quality : 85,
    maxEdge: Number.isFinite(maxEdge) ? maxEdge : 0,
  };
  const started = await tryStartBatchConvertJob(context.env, startParams);
  if (started?.isNew) {
    if (useCompute) {
      context.waitUntil(
        runFusedUploadAndDispatch(context.env, startParams, started.meta, files)
      );
    } else {
      context.waitUntil(
        (async () => {
          await mapPool(files, UPLOAD_PARALLEL, async (file, index) => {
            const body =
              typeof file.stream === "function" ? file.stream() : await file.arrayBuffer();
            await context.env.FILES.put(batchInputKey(batchId, index), body, {
              httpMetadata: {
                contentType: file.type || "application/octet-stream",
              },
            });
          });
          await runBatchConvertJob(context.env, startParams, started.meta);
        })()
      );
    }
    convertStarted = true;
  } else if (started) {
    convertStarted = true;
  }

  return Response.json({
    batchId,
    count: files.length,
    totalBytes,
    format,
    convertStarted,
    files: meta.files.map((f) => ({ index: f.index, name: f.name })),
  });
};