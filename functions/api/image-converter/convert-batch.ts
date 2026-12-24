/**
 * サーバー変換バッチ — 全ファイルを一度に受信し Hub 側で並列キュー処理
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
import {
  createServerImageBatchNdjsonResponse,
  parseBatchOutputFormat,
} from "../../lib/image-converter/batch-ndjson";

/** POST /api/image-converter/convert-batch */
export const onRequestPost: PagesFunction<Env> = async (context) => {
  const auth = await requireUser(context.request, context.env);
  if (auth instanceof Response) return auth;

  const db = getDb(context.env);
  const allowed = await canUserAccessApp(db, auth.id, IMAGE_CONVERTER_APP_SLUG);
  if (!allowed) {
    return jsonError("このアプリへのアクセス権限がありません", 403);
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

  let totalBytes = 0;
  for (const file of files) {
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

  const format = parseBatchOutputFormat(String(formData.get("format") ?? ""));
  if (!format) {
    return jsonError("出力形式が不正です", 400);
  }

  const quality = Number(formData.get("quality") ?? 85);
  const maxEdge = Number(formData.get("maxEdge") ?? 0);

  const items = files.map((file, index) => ({ file, index }));
  const hubOrigin = new URL(context.request.url).origin;

  return createServerImageBatchNdjsonResponse(
    context.env,
    auth,
    hubOrigin,
    items,
    format,
    Number.isFinite(quality) ? quality : 85,
    Number.isFinite(maxEdge) ? maxEdge : 0
  );
};