/**
 * RUNA-3D 生成ジョブ状態（D1: runa_3d_jobs）
 */

import type { MeshyMode } from "./client";
import {
  RUNA_3D_JOBS_TABLE,
  runa3dJobModelUrl,
  runa3dJobThumbnailUrl,
} from "../runa-3d/names";

export type MeshyJobPhase =
  | "image_to_3d"
  | "print_analyze"
  | "print_repair"
  | "uv_unwrap"
  | "retexture"
  | "done";

export interface MeshyJobPayload {
  mode: MeshyMode;
  runPrintPipeline: boolean;
  /** 複数視点入力（Multi-Image to 3D） */
  multiImage?: boolean;
  /** 入力画像の R2 キー（任意・デバッグ用） */
  inputR2Key?: string;
  /** 複数入力時の R2 キー（先頭は inputR2Key と同じ） */
  inputR2Keys?: string[];
  /** 最後に成功した Meshy タスク（生成後の印刷修正などに使用） */
  lastMeshyTaskId?: string;
  /** 完了 GLB の R2 キー */
  outputR2Key?: string;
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
  thumbnail_r2_key: string | null;
  error: string | null;
  title: string | null;
  chat_log_id: string | null;
  output_r2_key: string | null;
  title_generated_at: number | null;
  pinned_at: number | null;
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
    message?: string;
  }
): Promise<void> {
  const ts = Math.floor(Date.now() / 1000);
  await db
    .prepare(
      `INSERT INTO ${RUNA_3D_JOBS_TABLE} (
        id, user_id, status, progress, message, phase, active_task_id,
        payload_json, glb_url, thumbnail_url, error, created_at, updated_at
      ) VALUES (?, ?, 'running', 0, ?, 'image_to_3d', ?, ?, NULL, NULL, NULL, ?, ?)`
    )
    .bind(
      row.id,
      row.userId,
      row.message?.trim() || "Image-to-3D を開始しました",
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
      `SELECT * FROM ${RUNA_3D_JOBS_TABLE} WHERE id = ? AND user_id = ? LIMIT 1`
    )
    .bind(jobId, userId)
    .first<MeshyJobRow>();
}

/** ユーザーの生成履歴（新しい順） */
export async function listMeshyJobsForUser(
  db: D1Database,
  userId: string,
  limit = 24
): Promise<MeshyJobRow[]> {
  const cap = Math.min(Math.max(limit, 1), 48);
  const { results } = await db
    .prepare(
      `SELECT * FROM ${RUNA_3D_JOBS_TABLE} WHERE user_id = ?
       ORDER BY (pinned_at IS NULL) ASC, pinned_at DESC, created_at DESC
       LIMIT ?`
    )
    .bind(userId, cap)
    .all<MeshyJobRow>();
  return results ?? [];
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
    thumbnail_r2_key?: string | null;
    error?: string | null;
    payload?: MeshyJobPayload;
    title?: string | null;
    chat_log_id?: string | null;
    output_r2_key?: string | null;
    title_generated_at?: number | null;
    pinned_at?: number | null;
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
    .prepare(`UPDATE ${RUNA_3D_JOBS_TABLE} SET ${fields.join(", ")} WHERE id = ?`)
    .bind(...values)
    .run();
}

export function jobDeliveryPath(jobId: string): string {
  return runa3dJobModelUrl(jobId);
}

function hasClientThumbnail(row: MeshyJobRow): boolean {
  return Boolean(
    row.thumbnail_r2_key?.trim() ||
      row.thumbnail_url?.trim()
  );
}

/** サイドメニュー履歴一覧用 */
export function jobHistoryToJson(row: MeshyJobRow) {
  let mode: MeshyMode = "ugc";
  try {
    mode = parsePayload(row).mode;
  } catch {
    /* ignore */
  }
  const hasOutput =
    row.status === "succeeded" &&
    Boolean(row.output_r2_key?.trim() || row.glb_url);
  return {
    jobId: row.id,
    title: row.title ?? null,
    status: row.status,
    progress: row.progress,
    mode,
    thumbnailUrl:
      row.status === "succeeded" && hasClientThumbnail(row)
        ? runa3dJobThumbnailUrl(row.id)
        : null,
    glbUrl: hasOutput ? jobDeliveryPath(row.id) : null,
    error: row.error,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    titleGeneratedAt: row.title_generated_at ?? null,
    pinnedAt: row.pinned_at ?? null,
  };
}

export function jobToJson(row: MeshyJobRow) {
  const payload = parsePayload(row);
  const hasR2 = Boolean(payload.outputR2Key);
  const delivery =
    row.status === "succeeded" && (hasR2 || row.glb_url)
      ? jobDeliveryPath(row.id)
      : null;

  const body: {
    jobId: string;
    status: string;
    progress: number;
    message: string | null;
    phase: MeshyJobPhase;
    glbUrl: string | null;
    thumbnailUrl: string | null;
    error: string | null;
    title: string | null;
    chatLogId: string | null;
    updatedAt: number;
    previewGlbUrl?: string;
  } = {
    jobId: row.id,
    status: row.status,
    progress: row.progress,
    message: row.message,
    phase: row.phase,
    glbUrl: delivery,
    thumbnailUrl:
      row.status === "succeeded" && hasClientThumbnail(row)
        ? runa3dJobThumbnailUrl(row.id)
        : null,
    error: row.error,
    title: row.title ?? null,
    chatLogId: row.chat_log_id ?? null,
    updatedAt: row.updated_at,
  };
  if (delivery) {
    body.previewGlbUrl = delivery;
  }
  return body;
}