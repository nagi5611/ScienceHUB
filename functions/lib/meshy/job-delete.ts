/**
 * Meshy ジョブ削除（D1 + 関連 R2 オブジェクトのベストエフォート削除）
 */

import type { Env } from "../types";
import { getFiles } from "../r2";
import {
  legacyMeshyInputR2Key,
  legacyMeshyOutputR2Key,
  runa3dInputR2Key,
  runa3dOutputR2Key,
  runa3dThumbnailR2Key,
  RUNA_3D_JOBS_TABLE,
} from "../runa-3d/names";
import { getMeshyJob, parsePayload } from "./jobs";

export async function deleteMeshyJobForUser(
  env: Env,
  db: D1Database,
  jobId: string,
  userId: string
): Promise<boolean> {
  const row = await getMeshyJob(db, jobId, userId);
  if (!row) return false;

  const keys = new Set<string>();
  keys.add(runa3dOutputR2Key(jobId));
  keys.add(legacyMeshyOutputR2Key(jobId));
  keys.add(runa3dThumbnailR2Key(jobId));
  if (row.output_r2_key?.trim()) keys.add(row.output_r2_key.trim());
  if (row.thumbnail_r2_key?.trim()) keys.add(row.thumbnail_r2_key.trim());
  try {
    const payload = parsePayload(row);
    const inputKeys = [
      ...(payload.inputR2Keys ?? []),
      ...(payload.inputR2Key?.trim() ? [payload.inputR2Key.trim()] : []),
    ];
    for (const key of inputKeys) {
      if (!key?.trim()) continue;
      keys.add(key.trim());
      const inputId = key.split("/").pop();
      if (inputId) {
        keys.add(runa3dInputR2Key(inputId));
        keys.add(legacyMeshyInputR2Key(inputId));
      }
    }
    if (payload.outputR2Key?.trim()) keys.add(payload.outputR2Key.trim());
  } catch {
    /* ignore */
  }

  const bucket = getFiles(env);
  await Promise.all(
    [...keys].map(async (key) => {
      try {
        await bucket.delete(key);
      } catch {
        /* ignore */
      }
    })
  );

  const res = await db
    .prepare(`DELETE FROM ${RUNA_3D_JOBS_TABLE} WHERE id = ? AND user_id = ?`)
    .bind(jobId, userId)
    .run();
  return (res.meta.changes ?? 0) > 0;
}