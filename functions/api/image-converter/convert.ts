/**
 * 画像変換 API（Compute Agent または Cloudflare Images Worker）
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
  parseServerOutputFormat,
} from "../../lib/image-converter/cloudflare-images";
import { dispatchServerImageConvertViaCompute } from "../../lib/compute/dispatch-image";
import {
  isComputeGatewayConfigured,
  isComputeImageConvertEnabled,
} from "../../lib/compute/gateway-client";
import { COMPUTE_IMAGE_CONVERT_DOWN_MESSAGE } from "../../lib/compute/constants";
import {
  buildComputeConvertRequestedByLabel,
  sanitizeComputeConvertFilename,
} from "../../lib/compute/audit-label";

/** POST /api/image-converter/convert */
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

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return jsonError("file を指定してください", 400);
  }

  if (!file.size) {
    return jsonError("空のファイルは変換できません", 400);
  }

  if (file.size > MAX_SERVER_CONVERT_BYTES) {
    return jsonError(
      `ファイルサイズは ${Math.round(MAX_SERVER_CONVERT_BYTES / (1024 * 1024))}MB 以下にしてください`,
      400
    );
  }

  if (!isServerConvertFile(file.name, file.type)) {
    return jsonError("この API で変換できる形式ではありません", 400);
  }

  const format = parseServerOutputFormat(String(formData.get("format") ?? ""));
  if (!format) {
    return jsonError("出力形式が不正です", 400);
  }

  const quality = Number(formData.get("quality") ?? 85);
  const maxEdge = Number(formData.get("maxEdge") ?? 0);

  if (useCompute) {
    const hubOrigin = new URL(context.request.url).origin;
    return await dispatchServerImageConvertViaCompute(
      context.env,
      {
        file,
        format,
        quality: Number.isFinite(quality) ? quality : 85,
        maxEdge: Number.isFinite(maxEdge) ? maxEdge : 0,
        sourceFilename: sanitizeComputeConvertFilename(file.name),
        requestedByLabel: buildComputeConvertRequestedByLabel(auth),
        requestedAt: new Date().toISOString(),
      },
      hubOrigin
    );
  }

  const qualityNum = Number(formData.get("quality") ?? 85);
  const maxEdgeNum = Number(formData.get("maxEdge") ?? 0);
  const { convertServerImageViaCloudflareWorker } = await import(
    "../../lib/image-converter/server-convert-cf"
  );
  const result = await convertServerImageViaCloudflareWorker(
    context.env,
    file,
    format,
    Number.isFinite(qualityNum) ? qualityNum : 85,
    Number.isFinite(maxEdgeNum) ? maxEdgeNum : 0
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