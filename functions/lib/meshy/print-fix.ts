/**
 * 生成完了後の印刷修正（analyze → repair）を Meshy 上で開始する
 */

import { meshyCreate } from "./client";
import { getMeshyJob, updateMeshyJob, type MeshyJobRow } from "./jobs";
import { requireMeshyInputTaskId } from "./job-meshy-input";

/**
 * 成功済みジョブに対し print/analyze タスクを起動し、phase を print_analyze に戻す
 */
export async function startJobPrintFix(
  db: D1Database,
  apiKey: string,
  row: MeshyJobRow
): Promise<MeshyJobRow> {
  if (row.status !== "succeeded") {
    throw new Error("完了したジョブのみ印刷修正できます");
  }

  const inputTaskId = requireMeshyInputTaskId(row);

  const { task: analyzeCreated } = await meshyCreate(
    apiKey,
    "/openapi/v2/print/analyze",
    { input_task_id: inputTaskId }
  );

  await updateMeshyJob(db, row.id, {
    status: "running",
    phase: "print_analyze",
    active_task_id: analyzeCreated.id,
    progress: 0,
    message: "印刷適性を解析中…",
    error: null,
  });

  const updated = await getMeshyJob(db, row.id, row.user_id);
  if (!updated) {
    throw new Error("ジョブの更新に失敗しました");
  }
  return updated;
}