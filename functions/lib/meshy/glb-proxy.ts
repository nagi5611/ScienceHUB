/**
 * Meshy 署名付き GLB を同一オリジンから配信（ブラウザ GLTFLoader の CORS 回避）
 */

import type { Env } from "../types";
import { getFiles } from "../r2";
import { parsePayload, type MeshyJobRow } from "./jobs";

/** プレビュー用 GLB パス（認証付き GET） */
export function meshyJobPreviewGlbPath(jobId: string): string {
  return `/api/meshy/jobs/${encodeURIComponent(jobId)}/glb`;
}

/** ジョブの GLB を R2 優先でストリーム（旧ジョブは Meshy URL にフォールバック） */
export async function streamMeshyJobGlb(
  env: Env,
  row: MeshyJobRow
): Promise<Response> {
  if (row.status !== "succeeded") {
    return new Response("Not found", { status: 404 });
  }

  const payload = parsePayload(row);
  const r2Key = payload.outputR2Key?.trim();
  if (r2Key) {
    const obj = await getFiles(env).get(r2Key);
    if (!obj) {
      return new Response("Not found", { status: 404 });
    }
    const headers = new Headers({
      "Content-Type": "model/gltf-binary",
      "Cache-Control": "private, max-age=3600",
    });
    const len = obj.size;
    if (len != null) headers.set("Content-Length", String(len));
    return new Response(obj.body, { status: 200, headers });
  }

  const url = row.glb_url?.trim();
  if (!url || url.startsWith("/")) {
    return new Response("Not found", { status: 404 });
  }

  const upstream = await fetch(url);
  if (!upstream.ok) {
    return new Response("Failed to fetch model", { status: 502 });
  }

  const headers = new Headers();
  headers.set("Content-Type", "model/gltf-binary");
  headers.set("Cache-Control", "private, max-age=3600");
  const len = upstream.headers.get("content-length");
  if (len) headers.set("Content-Length", len);

  return new Response(upstream.body, { status: 200, headers });
}