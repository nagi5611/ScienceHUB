/**
 * ジョブサムネイルを同一オリジンから配信
 */

import type { Env } from "../types";
import { getFiles } from "../r2";
import { runa3dThumbnailR2Key } from "../runa-3d/names";
import { updateMeshyJob, type MeshyJobRow } from "./jobs";

function candidateThumbnailKeys(row: MeshyJobRow): string[] {
  const keys: string[] = [];
  if (row.thumbnail_r2_key?.trim()) keys.push(row.thumbnail_r2_key.trim());
  keys.push(runa3dThumbnailR2Key(row.id));
  return keys;
}

export async function streamRuna3dJobThumbnail(
  env: Env,
  db: D1Database,
  row: MeshyJobRow
): Promise<Response> {
  if (row.status !== "succeeded") {
    return new Response("Not found", { status: 404 });
  }

  const bucket = getFiles(env);
  for (const key of candidateThumbnailKeys(row)) {
    const obj = await bucket.get(key);
    if (obj) {
      const contentType =
        obj.httpMetadata?.contentType?.split(";")[0]?.trim() || "image/jpeg";
      return new Response(obj.body, {
        headers: {
          "Content-Type": contentType,
          "Cache-Control": "private, max-age=3600",
        },
      });
    }
  }

  const remote = row.thumbnail_url?.trim();
  if (
    remote &&
    (remote.startsWith("http://") || remote.startsWith("https://"))
  ) {
    const upstream = await fetch(remote);
    if (!upstream.ok) {
      return new Response("Not found", { status: 404 });
    }
    const bytes = new Uint8Array(await upstream.arrayBuffer());
    const contentType =
      upstream.headers.get("content-type")?.split(";")[0]?.trim() ||
      "image/jpeg";
    const r2Key = runa3dThumbnailR2Key(row.id);
    try {
      await bucket.put(r2Key, bytes, {
        httpMetadata: { contentType },
      });
      await updateMeshyJob(db, row.id, {
        thumbnail_r2_key: r2Key,
        thumbnail_url: null,
      });
    } catch {
      /* ストリームは続行 */
    }
    return new Response(bytes, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "private, max-age=3600",
      },
    });
  }

  return new Response("Not found", { status: 404 });
}