/**
 * 画像変換の監査ログ（ローカルファイル append）
 */

import fs from "node:fs/promises";
import path from "node:path";

const LOG_PATH = process.env.COMPUTE_AUDIT_LOG_PATH || "/data/logs/image-convert.log";
const TZ = process.env.TZ || "Asia/Tokyo";

let logDirReady = false;

function sanitizeField(value, maxLen = 500) {
  return String(value ?? "")
    .replace(/[\r\n\t]/g, " ")
    .trim()
    .slice(0, maxLen);
}

/** 何時何分何秒（TZ 準拠、既定は Asia/Tokyo） */
export function formatAuditTimestamp(date = new Date()) {
  const parts = new Intl.DateTimeFormat("ja-JP", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(date);
  const pick = (type) => parts.find((p) => p.type === type)?.value ?? "";
  return `${pick("year")}-${pick("month")}-${pick("day")} ${pick("hour")}:${pick("minute")}:${pick("second")}`;
}

async function ensureLogDir() {
  if (logDirReady) return;
  await fs.mkdir(path.dirname(LOG_PATH), { recursive: true });
  logDirReady = true;
}

/**
 * @param {{ jobId?: string; user?: string; filename?: string; hubRequestedAt?: string }} meta
 * @param {string} action 例: 変換を試行 / 変換完了 / 変換失敗
 * @param {string} [detail]
 */
export async function writeConvertAudit(meta, action, detail) {
  const when = formatAuditTimestamp();
  const user = sanitizeField(meta.user, 200) || "（ユーザー不明）";
  const filename =
    sanitizeField(meta.filename, 500) ||
    (meta.inputExt ? `*.${sanitizeField(meta.inputExt, 20)}` : "（ファイル名不明）");
  const job = meta.jobId ? ` job=${sanitizeField(meta.jobId, 80)}` : "";
  const hubAt = meta.hubRequestedAt
    ? ` hub受付=${sanitizeField(meta.hubRequestedAt, 40)}`
    : "";
  const tail = detail ? ` ${sanitizeField(detail, 500)}` : "";
  const line = `${when}\t${user}\t${filename}\t${action}${tail}${hubAt}${job}\n`;

  try {
    await ensureLogDir();
    await fs.appendFile(LOG_PATH, line, "utf8");
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[compute-agent] audit log write failed: ${message}`);
  }

  console.log(`[compute-agent] ${when} ${user} ${filename} ${action}${tail}`);
}

export function auditMetaFromJob(data) {
  return {
    jobId: data.job_id,
    user: data.requested_by_label,
    filename: data.source_filename,
    hubRequestedAt: data.requested_at,
    inputExt: data.input_ext,
  };
}