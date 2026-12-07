/**
 * Meshy 入力画像を R2 に保存し、Meshy API 用の HTTPS URL を返す
 */

import type { Env } from "../types";
import { getFiles } from "../r2";
import { isR2PresignConfigured, presignGetObject } from "../r2-presign";
import {
  legacyMeshyInputR2Key,
  runa3dInputPublicUrl,
  runa3dInputR2Key,
} from "../runa-3d/names";

/** Meshy が取得するまでの猶予（秒） */
export const MESHY_INPUT_URL_EXPIRES_SEC = 6 * 3600;

/** @deprecated */
export function meshyInputR2Key(inputId: string): string {
  return legacyMeshyInputR2Key(inputId);
}

export { runa3dInputR2Key };

/** リクエスト起点の公開オリジン（フォールバック URL 用） */
export function requestOrigin(request: Request): string {
  const url = new URL(request.url);
  return url.origin;
}

/**
 * 画像を R2 に保存し、Meshy image_to_3d 用の http(s) URL を返す。
 * 優先: R2 presigned GET。未設定時は同一オリジンの公開入力エンドポイント。
 */
export async function uploadMeshyInputImage(
  env: Env,
  request: Request,
  inputId: string,
  bytes: Uint8Array,
  mime: string
): Promise<{ r2Key: string; imageUrl: string }> {
  const r2Key = runa3dInputR2Key(inputId);
  const bucket = getFiles(env);
  await bucket.put(r2Key, bytes, {
    httpMetadata: { contentType: mime || "application/octet-stream" },
  });

  if (isR2PresignConfigured(env)) {
    const imageUrl = await presignGetObject(env, r2Key, {
      expiresSec: MESHY_INPUT_URL_EXPIRES_SEC,
      responseContentType: mime || undefined,
    });
    if (!imageUrl.startsWith("http://") && !imageUrl.startsWith("https://")) {
      throw new Error("入力画像の公開 URL を生成できませんでした");
    }
    return { r2Key, imageUrl };
  }

  const origin = requestOrigin(request);
  const imageUrl = `${origin}${runa3dInputPublicUrl(inputId)}`;
  return { r2Key, imageUrl };
}

/** フォールバック: presign なし時に Meshy から取得される入力画像 */
export async function streamMeshyInputImage(
  env: Env,
  inputId: string
): Promise<Response> {
  if (!/^[a-z0-9_]+$/i.test(inputId)) {
    return new Response("Not found", { status: 404 });
  }
  const bucket = getFiles(env);
  let obj = await bucket.get(runa3dInputR2Key(inputId));
  if (!obj) {
    obj = await bucket.get(legacyMeshyInputR2Key(inputId));
  }
  if (!obj) {
    return new Response("Not found", { status: 404 });
  }
  const contentType =
    obj.httpMetadata?.contentType ?? "application/octet-stream";
  return new Response(obj.body, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "private, max-age=3600",
    },
  });
}