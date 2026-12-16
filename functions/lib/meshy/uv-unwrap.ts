/**
 * UV アンラップ（Meshy v2 /openapi/v2/uv-unwrap）
 */

import { meshyCreate } from "./client";
import { getMeshyJob, updateMeshyJob, type MeshyJobRow } from "./jobs";
import { requireMeshyInputTaskId } from "./job-meshy-input";

export async function startJobUvUnwrap(
  db: D1Database,
  apiKey: string,
  row: MeshyJobRow
): Promise<MeshyJobRow> {
  if (row.status !== "succeeded") {
    throw new Error("完了したジョブのみ UV アンラップできます");
  }

  const inputTaskId = requireMeshyInputTaskId(row);

  const { task } = await meshyCreate(apiKey, "/openapi/v2/uv-unwrap", {
    input_task_id: inputTaskId,
  });

  await updateMeshyJob(db, row.id, {
    status: "running",
    phase: "uv_unwrap",
    active_task_id: task.id,
    progress: 0,
    message: "UV レイアウトを生成しています…",
    error: null,
  });

  const updated = await getMeshyJob(db, row.id, row.user_id);
  if (!updated) throw new Error("ジョブの更新に失敗しました");
  return updated;
}