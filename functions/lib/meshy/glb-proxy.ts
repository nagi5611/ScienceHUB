/**
 * Meshy 署名付き GLB を同一オリジンから配信（ブラウザ GLTFLoader の CORS 回避）
 */

import type { Env } from "../types";
import { getFiles } from "../r2";
import {
  legacyMeshyOutputR2Key,
  runa3dJobModelUrl,
  runa3dOutputR2Key,
} from "../runa-3d/names";
import { parsePayload, type MeshyJobRow } from "./jobs";

/** プレビュー用 3D モデル URL（認証付き GET） */
export function runa3dJobModelPath(jobId: string): string {
  return runa3dJobModelUrl(jobId);
}

/** @deprecated */
export const meshyJobPreviewGlbPath = runa3dJobModelPath;

async function getOutputObject(env: Env, row: MeshyJobRow) {
  const payload = parsePayload(row);
  const keys = [
    row.output_r2_key?.trim(),
    payload.outputR2Key?.trim(),
    runa3dOutputR2Key(row.id),
    legacyMeshyOutputR2Key(row.id),
  ].filter((k): k is string => Boolean(k));

  const bucket = getFiles(env);
  const seen = new Set<string>();
  for (const key of keys) {
    if (seen.has(key)) continue;
    seen.add(key);
    const obj = await bucket.get(key);
    if (obj) return obj;
  }
  return null;
}

/** ジョブの GLB を R2 優先でストリーム（旧ジョブは Meshy URL にフォールバック） */
export async function streamMeshyJobGlb(
  env: Env,
  row: MeshyJobRow
): Promise<Response> {
  if (row.status !== "succeeded") {
    return new Response("Not found", { status: 404 });
  }

  const obj = await getOutputObject(env, row);
  if (obj) {
    const headers = new Headers({
      "Content-Type": "model/gltf-binary",
      "Cache-Control": "private, no-cache, must-revalidate",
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
  headers.set("Cache-Control", "private, no-cache, must-revalidate");
  const len = upstream.headers.get("content-length");
  if (len) headers.set("Content-Length", len);

  return new Response(upstream.body, { status: 200, headers });
}