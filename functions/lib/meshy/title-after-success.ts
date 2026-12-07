/**
 * ジョブ成功後に Luna でタイトルを付け、履歴表示用に D1 を更新する
 */

import type { Env } from "../types";
import { getMeshyJob, updateMeshyJob } from "./jobs";
import { generateMeshyJobTitle } from "./title-generate";
import { isMeshyFallbackTitle } from "./title-fallback";

function fallbackTitle(createdAtSec: number): string {
  const d = new Date(createdAtSec * 1000);
  const md = `${d.getMonth() + 1}/${d.getDate()}`;
  return `生成モデル ${md}`;
}

/**
 * 成功済みジョブにタイトルがなければ生成する（既存タイトルは上書きしない）
 */
export async function ensureMeshyJobTitleAfterSuccess(
  env: Env,
  db: D1Database,
  jobId: string,
  userId: string
): Promise<void> {
  const row = await getMeshyJob(db, jobId, userId);
  if (!row || row.status !== "succeeded") return;
  if (row.title?.trim() && !isMeshyFallbackTitle(row.title)) return;

  try {
    await generateMeshyJobTitle(env, db, row);
    return;
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    console.error("meshy title generation failed:", jobId, msg);
  }

  const after = await getMeshyJob(db, jobId, userId);
  if (after?.title?.trim() && !isMeshyFallbackTitle(after.title)) return;

  const createdAt = after?.created_at ?? row.created_at;
  await updateMeshyJob(db, jobId, {
    title: fallbackTitle(createdAt),
    title_generated_at: null,
  });
}