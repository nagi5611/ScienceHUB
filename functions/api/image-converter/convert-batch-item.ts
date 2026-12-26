/**
 * ステージング済みバッチの 1 枚 — Hub 並列変換の結果取得（202 = 変換中）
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
  getBatchStagingMeta,
  isBatchStagingExpired,
} from "../../lib/image-converter/batch-staging";
import { fetchBatchItemConvertResult } from "../../lib/image-converter/batch-convert-runner";
import { getBatchJobState } from "../../lib/image-converter/batch-staging";

const POLL_BODY = { status: "converting" as const };

async function parseBatchItemRequest(context: Parameters<PagesFunction<Env>>[0]) {
  const url = new URL(context.request.url);
  if (context.request.method === "GET") {
    const batchId = url.searchParams.get("batchId")?.trim();
    const index = Number(url.searchParams.get("index"));
    const format = parseServerOutputFormat(String(url.searchParams.get("format") ?? ""));
    const quality = Number(url.searchParams.get("quality") ?? 85);
    const maxEdge = Number(url.searchParams.get("maxEdge") ?? 0);
    return { batchId, index, format, quality, maxEdge };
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
    return null;
  }
  return {
    batchId: body.batchId?.trim(),
    index: Number(body.index),
    format: parseServerOutputFormat(String(body.format ?? "")),
    quality: Number(body.quality ?? 85),
    maxEdge: Number(body.maxEdge ?? 0),
  };
}

async function handleBatchItem(context: Parameters<PagesFunction<Env>>[0]): Promise<Response> {
  const auth = await requireUser(context.request, context.env);
  if (auth instanceof Response) return auth;

  const db = getDb(context.env);
  const allowed = await canUserAccessApp(db, auth.id, IMAGE_CONVERTER_APP_SLUG);
  if (!allowed) {
    return jsonError("このアプリへのアクセス権限がありません", 403);
  }

  const parsed = await parseBatchItemRequest(context);
  if (!parsed) {
    return jsonError("JSON が不正です", 400);
  }

  const { batchId, index, format, quality, maxEdge } = parsed;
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

  const job = await getBatchJobState(context.env, batchId);
  if (!job) {
    return jsonError("変換が開始されていません（convert-batch-start を呼んでください）", 409);
  }

  const result = await fetchBatchItemConvertResult(context.env, batchId, index);
  if (result.ready) {
    return new Response(result.stream, {
      headers: {
        "Content-Type": result.mime,
        "Cache-Control": "private, no-store",
      },
    });
  }

  if (result.status === "error") {
    return jsonError(result.error ?? "サーバー変換に失敗しました", 502);
  }

  return Response.json(POLL_BODY, {
    status: 202,
    headers: {
      "Cache-Control": "private, no-store",
      "Retry-After": "1",
    },
  });
}

export const onRequestGet: PagesFunction<Env> = async (context) => handleBatchItem(context);
export const onRequestPost: PagesFunction<Env> = async (context) => handleBatchItem(context);