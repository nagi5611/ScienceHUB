/**
 * サーバーバッチ変換 — 開発者コンソール向け時系列ログ
 */

const PREFIX = "[ICV-batch]";

/** @type {number | null} */
let sessionT0 = null;

/** @type {Array<{ at: number, iso: string, relSec: string, phase: string, event: string, detail?: unknown }>} */
let eventLog = [];

function isEnabled() {
  try {
    return globalThis.localStorage?.getItem("icvBatchDebug") !== "0";
  } catch {
    return true;
  }
}

function relSec(at) {
  const base = sessionT0 ?? at;
  return `${((at - base) / 1000).toFixed(3)}s`;
}

/**
 * @param {string} phase
 * @param {string} event
 * @param {unknown} [detail]
 */
export function icvBatchLog(phase, event, detail) {
  if (!isEnabled()) return;
  const at = typeof performance !== "undefined" ? performance.now() : Date.now();
  const iso = new Date().toISOString();
  const rel = relSec(at);
  const entry = { at, iso, relSec: rel, phase, event, detail };
  eventLog.push(entry);
  if (typeof globalThis !== "undefined") {
    globalThis.__icvBatchEventLog = eventLog;
  }
  const head = `${PREFIX} +${rel} ${phase} · ${event}`;
  if (detail !== undefined) {
    console.log(head, detail);
  } else {
    console.log(head);
  }
}

/**
 * @param {string} phase
 * @param {string} title
 */
export function icvBatchGroup(phase, title) {
  if (!isEnabled()) return () => {};
  const at = typeof performance !== "undefined" ? performance.now() : Date.now();
  const label = `${PREFIX} +${relSec(at)} ${phase} · ${title}`;
  console.groupCollapsed(label);
  return () => console.groupEnd();
}

/** 新しいバッチセッション */
export function icvBatchSessionStart(meta) {
  sessionT0 = typeof performance !== "undefined" ? performance.now() : Date.now();
  eventLog = [];
  icvBatchLog("session", "start", meta);
}

/**
 * @param {Record<string, number>} marks
 * @param {Record<string, unknown>} [extra]
 */
export function icvBatchLogSegmentTable(marks, extra) {
  if (!isEnabled()) return;
  const uploadMs = marks.uploadEnd - marks.uploadStart;
  const convertStartAckMs = marks.convertAck - marks.uploadStart;
  const agentAndQueueMs = marks.pollReady - marks.convertAck;
  const downloadMs = marks.downloadEnd - marks.pollReady;
  const totalClientMs = marks.downloadEnd - marks.uploadStart;
  const rows = {
    "1_upload": `${(uploadMs / 1000).toFixed(2)}s`,
    "2_convertStartAck": `${(convertStartAckMs / 1000).toFixed(2)}s`,
    "3_agentAndQueue": `${(agentAndQueueMs / 1000).toFixed(2)}s`,
    "4_statusPoll_wall": `${((marks.statusPollMs ?? 0) / 1000).toFixed(2)}s (${marks.statusPollCount ?? 0} polls)`,
    "5_download": `${(downloadMs / 1000).toFixed(2)}s`,
    totalClient: `${(totalClientMs / 1000).toFixed(2)}s`,
    serverDispatchMs: marks.serverPhaseMs
      ? `${(marks.serverPhaseMs / 1000).toFixed(2)}s`
      : "(未取得)",
    ...extra,
  };
  icvBatchLog("summary", "区間経過", rows);
  console.table(rows);
}

/**
 * @param {string} message
 * @param {unknown} [detail]
 */
export function icvBatchError(phase, message, detail) {
  if (!isEnabled()) return;
  const at = typeof performance !== "undefined" ? performance.now() : Date.now();
  console.error(`${PREFIX} +${relSec(at)} ${phase} · ERROR ${message}`, detail ?? "");
  eventLog.push({
    at,
    iso: new Date().toISOString(),
    relSec: relSec(at),
    phase,
    event: `ERROR: ${message}`,
    detail,
  });
}

export function icvBatchAgentQueueHint(completed, total, previousCompleted) {
  const parallel = 16;
  const remaining = Math.max(0, total - completed);
  const inFlightEstimate = Math.min(parallel, remaining);
  const delta = completed - previousCompleted;
  if (delta > 0) {
    icvBatchLog("agent", "並列キュー進捗", {
      completed,
      total,
      deltaThisPoll: delta,
      inFlightEstimate: `〜${inFlightEstimate}/16`,
      note: "Hub status から推定（compute-agent の実スロットはサーバー側）",
    });
  }
}