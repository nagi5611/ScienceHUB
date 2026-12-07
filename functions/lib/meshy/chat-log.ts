/**
 * RUNA-3D 生成ジョブ用チャットログ（履歴 UI 用データ基盤）
 */

import { createId } from "../types";
import {
  RUNA_3D_JOB_CHAT_LOGS_TABLE,
  RUNA_3D_JOBS_TABLE,
} from "../runa-3d/names";

export interface MeshyChatLogMessage {
  role: "system" | "user" | "assistant";
  content: string;
  createdAt: number;
}

export interface MeshyJobChatLogRow {
  id: string;
  user_id: string;
  job_id: string;
  messages_json: string;
  created_at: number;
  updated_at: number;
}

export function parseChatLogMessages(row: MeshyJobChatLogRow): MeshyChatLogMessage[] {
  try {
    const parsed = JSON.parse(row.messages_json) as MeshyChatLogMessage[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** ジョブに紐づくチャットログを取得（なければ null） */
export async function getMeshyJobChatLog(
  db: D1Database,
  jobId: string,
  userId: string
): Promise<MeshyJobChatLogRow | null> {
  return db
    .prepare(
      `SELECT * FROM ${RUNA_3D_JOB_CHAT_LOGS_TABLE} WHERE job_id = ? AND user_id = ? LIMIT 1`
    )
    .bind(jobId, userId)
    .first<MeshyJobChatLogRow>();
}

/** 空ログを作成し meshy_jobs.chat_log_id を更新する */
export async function ensureMeshyJobChatLog(
  db: D1Database,
  jobId: string,
  userId: string
): Promise<MeshyJobChatLogRow> {
  const existing = await getMeshyJobChatLog(db, jobId, userId);
  if (existing) return existing;

  const id = createId("runa3d_chat");
  const ts = Math.floor(Date.now() / 1000);
  await db
    .prepare(
      `INSERT INTO ${RUNA_3D_JOB_CHAT_LOGS_TABLE} (id, user_id, job_id, messages_json, created_at, updated_at)
       VALUES (?, ?, ?, '[]', ?, ?)`
    )
    .bind(id, userId, jobId, ts, ts)
    .run();

  await db
    .prepare(
      `UPDATE ${RUNA_3D_JOBS_TABLE} SET chat_log_id = ?, updated_at = ? WHERE id = ? AND user_id = ?`
    )
    .bind(id, ts, jobId, userId)
    .run();

  const row = await getMeshyJobChatLog(db, jobId, userId);
  if (!row) {
    throw new Error("チャットログの作成に失敗しました");
  }
  return row;
}

export async function appendMeshyChatLogMessage(
  db: D1Database,
  logId: string,
  userId: string,
  message: Omit<MeshyChatLogMessage, "createdAt"> & { createdAt?: number }
): Promise<void> {
  const row = await db
    .prepare(
      `SELECT * FROM ${RUNA_3D_JOB_CHAT_LOGS_TABLE} WHERE id = ? AND user_id = ? LIMIT 1`
    )
    .bind(logId, userId)
    .first<MeshyJobChatLogRow>();
  if (!row) {
    throw new Error("チャットログが見つかりません");
  }

  const messages = parseChatLogMessages(row);
  messages.push({
    role: message.role,
    content: message.content,
    createdAt: message.createdAt ?? Math.floor(Date.now() / 1000),
  });

  const ts = Math.floor(Date.now() / 1000);
  await db
    .prepare(
      `UPDATE ${RUNA_3D_JOB_CHAT_LOGS_TABLE} SET messages_json = ?, updated_at = ? WHERE id = ?`
    )
    .bind(JSON.stringify(messages), ts, logId)
    .run();
}