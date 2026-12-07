/**
 * Meshy ジョブ削除（D1 + 関連 R2 オブジェクトのベストエフォート削除）
 */

import type { Env } from "../types";
import { getFiles } from "../r2";
import { meshyOutputR2Key } from "./output-storage";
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
  keys.add(meshyOutputR2Key(jobId));
  if (row.output_r2_key?.trim()) keys.add(row.output_r2_key.trim());
  try {
    const payload = parsePayload(row);
    if (payload.inputR2Key?.trim()) keys.add(payload.inputR2Key.trim());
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
    .prepare(`DELETE FROM meshy_jobs WHERE id = ? AND user_id = ?`)
    .bind(jobId, userId)
    .run();
  return (res.meta.changes ?? 0) > 0;
}