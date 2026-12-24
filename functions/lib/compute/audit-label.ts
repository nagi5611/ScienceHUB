/**
 * Compute 変換ジョブの監査ログ用ラベル
 */

import type { SessionUser } from "../types";

/** Agent ログに載せる「誰が」（表示名 + ユーザー名） */
export function buildComputeConvertRequestedByLabel(user: SessionUser): string {
  const display = user.display_name?.trim() || user.username?.trim() || "unknown";
  const username = user.username?.trim();
  const label = username && username !== display ? `${display} (${username})` : display;
  return label.slice(0, 200);
}

/** ログ用ファイル名（改行等を除去） */
export function sanitizeComputeConvertFilename(name: string): string {
  return String(name ?? "")
    .replace(/[\r\n\t]/g, " ")
    .trim()
    .slice(0, 500);
}