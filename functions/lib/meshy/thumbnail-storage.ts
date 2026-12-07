/**
 * 生成サムネイルを R2 に保存（外部 CDN URL をクライアントに渡さない）
 */

import type { Env } from "../types";
import { getFiles } from "../r2";
import { runa3dThumbnailR2Key } from "../runa-3d/names";

/** 外部 URL からサムネを取得して R2 キーを返す（失敗時 null） */
export async function persistJobThumbnailToR2(
  env: Env,
  jobId: string,
  sourceUrl: string | null | undefined
): Promise<string | null> {
  const url = sourceUrl?.trim();
  if (!url || (!url.startsWith("http://") && !url.startsWith("https://"))) {
    return null;
  }

  try {
    const upstream = await fetch(url);
    if (!upstream.ok) return null;
    const bytes = new Uint8Array(await upstream.arrayBuffer());
    if (bytes.byteLength < 32) return null;

    const contentType =
      upstream.headers.get("content-type")?.split(";")[0]?.trim() ||
      "image/jpeg";
    const r2Key = runa3dThumbnailR2Key(jobId);
    await getFiles(env).put(r2Key, bytes, {
      httpMetadata: { contentType },
    });
    return r2Key;
  } catch (e) {
    console.error("runa3d thumbnail persist failed:", jobId, e);
    return null;
  }
}