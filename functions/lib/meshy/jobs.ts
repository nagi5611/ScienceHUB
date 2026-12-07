/**
 * Meshy ジョブ状態（D1）
 */

import type { MeshyMode } from "./client";

export type MeshyJobPhase =
  | "image_to_3d"
  | "print_analyze"
  | "print_repair"
  | "done";

export interface MeshyJobPayload {
  mode: MeshyMode;
  runPrintPipeline: boolean;
  /** 入力画像の R2 キー（任意・デバッグ用） */
  inputR2Key?: string;
  /** 最後に成功した Meshy タスク（生成後の印刷修正などに使用） */
  lastMeshyTaskId?: string;
}

export interface MeshyJobRow {
  id: string;
  user_id: string;
  status: string;
  progress: number;
  message: string | null;
  phase: MeshyJobPhase;
  active_task_id: string | null;
  payload_json: string;
  glb_url: string | null;
  thumbnail_url: string | null;
  error: string | null;
  created_at: number;
  updated_at: number;
}

export function parsePayload(row: MeshyJobRow): MeshyJobPayload {
  return JSON.parse(row.payload_json) as MeshyJobPayload;
}

export async function insertMeshyJob(
  db: D1Database,
  row: {
    id: string;
    userId: string;
    payload: MeshyJobPayload;
    activeTaskId: string;
  }
): Promise<void> {
  const ts = Math.floor(Date.now() / 1000);
  await db
    .prepare(
      `INSERT INTO meshy_jobs (
        id, user_id, status, progress, message, phase, active_task_id,
        payload_json, glb_url, thumbnail_url, error, created_at, updated_at
      ) VALUES (?, ?, 'running', 0, ?, 'image_to_3d', ?, ?, NULL, NULL, NULL, ?, ?)`
    )
    .bind(
      row.id,
      row.userId,
      "Image-to-3D を開始しました",
      row.activeTaskId,
      JSON.stringify(row.payload),
      ts,
      ts
    )
    .run();
}

export async function getMeshyJob(
  db: D1Database,
  jobId: string,
  userId: string
): Promise<MeshyJobRow | null> {
  return db
    .prepare(
      `SELECT * FROM meshy_jobs WHERE id = ? AND user_id = ? LIMIT 1`
    )
    .bind(jobId, userId)
    .first<MeshyJobRow>();
}

export async function updateMeshyJob(
  db: D1Database,
  jobId: string,
  patch: {
    status?: string;
    progress?: number;
    message?: string | null;
    phase?: MeshyJobPhase;
    active_task_id?: string | null;
    glb_url?: string | null;
    thumbnail_url?: string | null;
    error?: string | null;
    payload?: MeshyJobPayload;
  }
): Promise<void> {
  const fields: string[] = ["updated_at = ?"];
  const values: unknown[] = [Math.floor(Date.now() / 1000)];

  if (patch.payload !== undefined) {
    fields.push("payload_json = ?");
    values.push(JSON.stringify(patch.payload));
  }

  for (const [key, val] of Object.entries(patch)) {
    if (key === "payload") continue;
    if (val !== undefined) {
      fields.push(`${key} = ?`);
      values.push(val);
    }
  }
  values.push(jobId);
  await db
    .prepare(`UPDATE meshy_jobs SET ${fields.join(", ")} WHERE id = ?`)
    .bind(...values)
    .run();
}

export function jobToJson(row: MeshyJobRow) {
  const body: {
    status: string;
    progress: number;
    message: string | null;
    phase: MeshyJobPhase;
    glbUrl: string | null;
    thumbnailUrl: string | null;
    error: string | null;
    previewGlbUrl?: string;
  } = {
    status: row.status,
    progress: row.progress,
    message: row.message,
    phase: row.phase,
    glbUrl: row.glb_url,
    thumbnailUrl: row.thumbnail_url,
    error: row.error,
  };
  if (row.status === "succeeded" && row.glb_url) {
    body.previewGlbUrl = `/api/meshy/jobs/${encodeURIComponent(row.id)}/glb`;
  }
  return body;
}