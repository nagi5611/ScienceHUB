/**
 * Meshy 署名付き GLB を同一オリジンから配信（ブラウザ GLTFLoader の CORS 回避）
 */

import type { MeshyJobRow } from "./jobs";

/** プレビュー用 GLB パス（認証付き GET） */
export function meshyJobPreviewGlbPath(jobId: string): string {
  return `/api/meshy/jobs/${encodeURIComponent(jobId)}/glb`;
}

/** ジョブに保存された glb_url からストリームを返す */
export async function streamMeshyJobGlb(row: MeshyJobRow): Promise<Response> {
  const url = row.glb_url?.trim();
  if (!url || row.status !== "succeeded") {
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