/**
 * Meshy 後処理 API 用の input_task_id 解決
 */

import { parsePayload, type MeshyJobRow } from "./jobs";

/** 成功済みジョブから Meshy input_task_id を得る */
export function requireMeshyInputTaskId(row: MeshyJobRow): string {
  const payload = parsePayload(row);
  const id = payload.lastMeshyTaskId?.trim();
  if (!id) {
    throw new Error(
      "このジョブには再処理用のタスク情報がありません。モデルを再生成してからお試しください。"
    );
  }
  return id;
}

export function assertJobRetextureReady(row: MeshyJobRow): void {
  if (row.status !== "succeeded") {
    throw new Error("完了したジョブのみこの処理を実行できます");
  }
  requireMeshyInputTaskId(row);
}