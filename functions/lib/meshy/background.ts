/**
 * タブを閉じても Meshy ジョブをサーバー側で最後まで進める
 */

import type { Env } from "../types";
import { getDb } from "../db";
import { advanceMeshyJob } from "./runner";
import { getMeshyJob } from "./jobs";
import { ensureMeshyJobTitleAfterSuccess } from "./title-after-success";

const POLL_INTERVAL_MS = 3000;
const MAX_RUNTIME_MS = 35 * 60 * 1000;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * D1 上のジョブが succeeded / failed になるまで Meshy をポールして進行する
 */
export async function runMeshyJobUntilSettled(
  env: Env,
  jobId: string,
  userId: string
): Promise<void> {
  const apiKey = env.MESHY_API_KEY?.trim();
  if (!apiKey) {
    console.error("meshy background: MESHY_API_KEY missing", jobId);
    return;
  }

  const db = getDb(env);
  const started = Date.now();

  while (Date.now() - started < MAX_RUNTIME_MS) {
    const row = await getMeshyJob(db, jobId, userId);
    if (!row) return;
    if (row.status === "succeeded") {
      await ensureMeshyJobTitleAfterSuccess(env, db, jobId, userId);
      return;
    }
    if (row.status === "failed") return;

    try {
      await advanceMeshyJob(env, db, apiKey, row, 4);
    } catch (e) {
      const err = e instanceof Error ? e : new Error(String(e));
      console.error("meshy background advance failed:", jobId, err.message);
      return;
    }

    const after = await getMeshyJob(db, jobId, userId);
    if (!after || after.status === "failed") return;
    if (after.status === "succeeded") {
      await ensureMeshyJobTitleAfterSuccess(env, db, jobId, userId);
      return;
    }

    await sleep(POLL_INTERVAL_MS);
  }

  console.warn("meshy background: timed out", jobId);
}