/**
 * 生成完了 GLB を Meshy から取得して R2 に保存する
 */

import type { Env } from "../types";
import { getFiles } from "../r2";

export function meshyOutputR2Key(jobId: string): string {
  return `meshy/outputs/${jobId}.glb`;
}

/** Meshy の GLB URL をダウンロードし R2 に配置する */
export async function persistJobGlbToR2(
  env: Env,
  jobId: string,
  meshyGlbUrl: string
): Promise<string> {
  const url = meshyGlbUrl.trim();
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    throw new Error("GLB の取得 URL が不正です");
  }

  const upstream = await fetch(url);
  if (!upstream.ok) {
    throw new Error(`GLB のダウンロードに失敗しました (${upstream.status})`);
  }

  const bytes = new Uint8Array(await upstream.arrayBuffer());
  if (bytes.byteLength < 64) {
    throw new Error("GLB が空か小さすぎます");
  }

  const r2Key = meshyOutputR2Key(jobId);
  const bucket = getFiles(env);
  await bucket.put(r2Key, bytes, {
    httpMetadata: { contentType: "model/gltf-binary" },
  });
  return r2Key;
}