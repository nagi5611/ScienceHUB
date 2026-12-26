/**
 * サーバー変換バッチ — アップロード直後に Hub で変換開始 → バッチ状態を軽量ポーリング → 一括ダウンロード
 */

import { mapPool } from "./async-pool.js";
import {
  icvBatchAgentQueueHint,
  icvBatchError,
  icvBatchGroup,
  icvBatchLog,
  icvBatchLogSegmentTable,
  icvBatchSessionStart,
} from "./batch-debug-log.js";

/** デプロイ識別（古いバンドル検知用） */
export const SERVER_BATCH_CLIENT_BUILD = "20251226l";

export const SERVER_BATCH_POLL_PARALLEL = 24;

const BATCH_STATUS_POLL_MS = 250;
const BATCH_STATUS_POLL_MS_FAST = 120;
const BATCH_STATUS_MAX_ATTEMPTS = 600;
/** 旧: 9.5s 固定待機は進捗表示を遅らせるだけだったため廃止 */
const BATCH_STATUS_INITIAL_WAIT_MS = 0;
const BATCH_STATUS_FIRST_POLL_MS = 80;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function nowMs() {
  return typeof performance !== "undefined" ? performance.now() : Date.now();
}

/**
 * @param {Record<string, number>} marks
 * @param {(detail: Record<string, unknown>) => void} [onTimings]
 * @param {string} [batchId]
 */
function publishTimings(marks, onTimings, batchId) {
  const segments = {
    uploadMs: marks.uploadEnd - marks.uploadStart,
    convertStartAckMs: marks.convertAck - marks.uploadStart,
    statusPollMs: marks.statusPollMs,
    statusPollCount: marks.statusPollCount,
    downloadMs:
      marks.downloadEnd -
      (marks.downloadStart ?? marks.pollReady ?? marks.convertAck),
    agentAndQueueMs:
      (marks.pollReady ?? marks.downloadEnd) - marks.convertAck,
    pipelineAfterConvertAckMs: marks.downloadEnd - marks.convertAck,
    firstProgressMs:
      marks.firstProgressAt != null
        ? marks.firstProgressAt - marks.uploadStart
        : undefined,
    totalClientMs: marks.downloadEnd - marks.uploadStart,
    serverPhaseMs: marks.serverPhaseMs,
  };
  const payload = { batchId, marks, segments };
  if (typeof globalThis !== "undefined") {
    globalThis.__icvLastBatchTimings = payload;
  }
  icvBatchLogSegmentTable(marks, { batchId });
  icvBatchLog("session", "complete", { batchId, segments });
  onTimings?.(payload);
}

/**
 * @param {File[]} files
 * @param {{
 *   format: import('./convert-core.js').RasterFormat,
 *   quality: number,
 *   maxEdge: number,
 *   onPhase?: (phase: 'upload' | 'convert' | 'download') => void,
 *   onTimings?: (detail: Record<string, unknown>) => void,
 * }} options
 * @param {{ onResult?: (index: number, result: { ok: true, blob: Blob, mime: string } | { ok: false, error: string }) => void | Promise<void> }} [callbacks]
 */
export async function convertServerImageBatch(files, options, callbacks = {}) {
  if (files.length === 0) return [];

  const fileMeta = files.map((f, index) => ({
    index,
    name: f.name,
    size: f.size,
  }));

  icvBatchSessionStart({
    build: SERVER_BATCH_CLIENT_BUILD,
    count: files.length,
    format: options.format,
    quality: options.quality,
    maxEdge: options.maxEdge || 0,
    files: fileMeta,
    hint: "localStorage.icvBatchDebug=0 でログ抑制",
  });

  /** @type {Record<string, number>} */
  const marks = {
    uploadStart: nowMs(),
    uploadEnd: 0,
    convertAck: 0,
    pollReady: 0,
    downloadEnd: 0,
    statusPollMs: 0,
    statusPollCount: 0,
    serverPhaseMs: 0,
  };

  options.onPhase?.("upload");
  icvBatchLog("upload", "開始", { fileCount: files.length });

  const formData = new FormData();
  for (const file of files) {
    formData.append("file", file);
  }
  formData.append("format", options.format);
  formData.append("quality", String(options.quality));
  formData.append("maxEdge", String(options.maxEdge || 0));

  let ingestRes;
  try {
    ingestRes = await fetch("/api/image-converter/convert-batch", {
      method: "POST",
      body: formData,
      credentials: "same-origin",
    });
  } catch (err) {
    icvBatchError("upload", "convert-batch ネットワーク失敗", err);
    throw err;
  }

  marks.uploadEnd = nowMs();
  icvBatchLog("upload", "完了", {
    httpStatus: ingestRes.status,
    elapsedSec: ((marks.uploadEnd - marks.uploadStart) / 1000).toFixed(2),
  });

  if (!ingestRes.ok) {
    let message = "サーバーへの一括送信に失敗しました";
    try {
      const data = await ingestRes.json();
      if (data?.error) message = data.error;
      icvBatchError("upload", message, data);
    } catch {
      icvBatchError("upload", message, { status: ingestRes.status });
    }
    throw new Error(message);
  }

  const ingest = await ingestRes.json();
  const batchId = ingest.batchId;
  icvBatchLog("upload", "ingest 応答", ingest);
  if (!batchId) {
    icvBatchError("upload", "batchId なし", ingest);
    throw new Error("バッチ ID を取得できませんでした");
  }

  if (!ingest.convertStarted) {
    icvBatchLog("convert-start", "POST convert-batch-start", { batchId });
    const startBody = {
      batchId,
      format: options.format,
      quality: options.quality,
      maxEdge: options.maxEdge || 0,
    };
    const tStart = nowMs();
    const startRes = await fetch("/api/image-converter/convert-batch-start", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(startBody),
    });
    marks.convertAck = nowMs();
    let startJson = null;
    try {
      startJson = await startRes.clone().json();
    } catch {
      /* ignore */
    }
    icvBatchLog("convert-start", "応答", {
      httpStatus: startRes.status,
      elapsedSec: ((marks.convertAck - tStart) / 1000).toFixed(2),
      body: startJson,
    });
    if (!startRes.ok) {
      let message = "サーバーでの並列変換の開始に失敗しました";
      if (startJson?.error) message = startJson.error;
      icvBatchError("convert-start", message, startJson);
      throw new Error(message);
    }
  } else {
    marks.convertAck = marks.uploadEnd;
    icvBatchLog("convert-start", "ingest 内で開始済み", {
      convertStarted: true,
      elapsedFromUploadSec: ((marks.convertAck - marks.uploadStart) / 1000).toFixed(2),
    });
  }

  const payloadBase = {
    batchId,
    format: options.format,
    quality: options.quality,
    maxEdge: options.maxEdge || 0,
  };

  options.onPhase?.("convert");
  icvBatchLog("convert", "フェーズ開始（エージェント待ち）", {
    batchId,
    initialStatusWaitSec: BATCH_STATUS_INITIAL_WAIT_MS / 1000,
  });

  /** @type {Array<{ ok: true, blob: Blob, mime: string } | { ok: false, error: string } | null>} */
  const results = new Array(files.length).fill(null);

  let readyPayload;
  try {
    readyPayload = await pollBatchAndDownloadInParallel({
      batchId,
      fileCount: files.length,
      marks,
      fileMeta,
      payloadBase,
      results,
      callbacks,
      onDownloadPhase: () => options.onPhase?.("download"),
    });
  } catch (err) {
    icvBatchError("convert", err instanceof Error ? err.message : "待機失敗", {
      batchId,
      polls: marks.statusPollCount,
    });
    throw err;
  }
  marks.pollReady = marks.pollReady ?? nowMs();
  if (readyPayload?.phase_ms?.dispatch_ms) {
    marks.serverPhaseMs = readyPayload.phase_ms.dispatch_ms;
  }
  icvBatchLog("convert", "完了検知（ダウンロード並列終了）", {
    batchId,
    elapsedFromConvertAckSec: ((marks.downloadEnd - marks.convertAck) / 1000).toFixed(2),
    readyPayload,
  });

  try {
    marks.downloadEnd = nowMs();
    publishTimings(marks, options.onTimings, batchId);
    await fetch("/api/image-converter/convert-batch-discard", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ batchId }),
    }).catch(() => {});
  }

  return results;
}

/**
 * status ポーリングと item GET を並列化（変換中から取得開始）
 */
async function pollBatchAndDownloadInParallel(ctx) {
  const {
    batchId,
    fileCount,
    marks,
    fileMeta,
    payloadBase,
    results,
    callbacks,
    onDownloadPhase,
  } = ctx;

  const indices = filesIndices(fileCount);
  let batchReadyPayload = null;
  let downloadPhaseAnnounced = false;
  /** @type {Set<number>} */
  const downloadInflight = new Set();

  const tryStartDownloads = (completed) => {
    if (completed > 0 && marks.downloadStart == null) {
      marks.downloadStart = nowMs();
      if (!downloadPhaseAnnounced) {
        downloadPhaseAnnounced = true;
        onDownloadPhase?.();
        icvBatchLog("download", "並列フェーズ開始（変換と同時）", {
          parallel: SERVER_BATCH_POLL_PARALLEL,
        });
      }
    }
    if (completed <= 0) return;
    const pending = indices.filter(
      (i) => !results[i] && !downloadInflight.has(i)
    );
    for (const index of pending) {
      downloadInflight.add(index);
      const name = fileMeta[index]?.name ?? `#${index}`;
      void (async () => {
        try {
          const tFile = nowMs();
          icvBatchLog("file", "処理開始", { index, name });
          const result = await fetchBatchItemOnce(index, payloadBase, name);
          results[index] = result;
          if (result.ok) {
            icvBatchLog("file", "処理完了", {
              index,
              name,
              bytes: result.blob.size,
              elapsedSec: ((nowMs() - tFile) / 1000).toFixed(2),
            });
          } else {
            icvBatchError("file", result.error, { index, name });
          }
          if (callbacks.onResult) {
            await callbacks.onResult(index, result);
          }
        } finally {
          downloadInflight.delete(index);
        }
      })();
    }
  };

  const readyData = await waitForBatchReady(batchId, fileCount, marks, fileMeta, {
    onPoll: (data) => {
      batchReadyPayload = data;
      tryStartDownloads(data.completed ?? 0);
    },
  });

  marks.pollReady = nowMs();
  tryStartDownloads(fileCount);

  while (results.some((r) => r == null)) {
    await sleep(40);
  }

  return readyData ?? batchReadyPayload;
}

function filesIndices(n) {
  return Array.from({ length: n }, (_, i) => i);
}

/**
 * @param {string} batchId
 * @param {number} fileCount
 * @param {Record<string, number>} marks
 * @param {Array<{ index: number, name: string, size: number }>} fileMeta
 * @param {{ onPoll?: (data: Record<string, unknown>) => void }} [hooks]
 */
async function waitForBatchReady(batchId, fileCount, marks, fileMeta, hooks = {}) {
  let pollInterval = BATCH_STATUS_POLL_MS_FAST;
  let lastDone = -1;
  let lastCompleted = 0;

  if (BATCH_STATUS_INITIAL_WAIT_MS > 0) {
    icvBatchLog("status", `初期待機 ${BATCH_STATUS_INITIAL_WAIT_MS}ms`, {
      reason: "エージェント並列変換の立ち上げ待ち",
    });
    await sleep(BATCH_STATUS_INITIAL_WAIT_MS);
  } else {
    icvBatchLog("status", "即時ポーリング開始", {
      firstPollDelayMs: BATCH_STATUS_FIRST_POLL_MS,
    });
    await sleep(BATCH_STATUS_FIRST_POLL_MS);
  }

  marks.convertNotifyMs = marks.convertAck;
  marks.firstStatusPollStart = nowMs();

  for (let attempt = 0; attempt < BATCH_STATUS_MAX_ATTEMPTS; attempt += 1) {
    const tPoll = nowMs();
    let response;
    try {
      response = await fetch(
        `/api/image-converter/convert-batch-status?batchId=${encodeURIComponent(batchId)}`,
        { credentials: "same-origin", cache: "no-store" }
      );
    } catch (err) {
      icvBatchError("status", "ポーリングネットワーク失敗", { attempt, err });
      throw err;
    }
    const pollWall = nowMs() - tPoll;
    marks.statusPollMs += pollWall;
    marks.statusPollCount += 1;

    let data;
    try {
      data = await response.json();
    } catch (err) {
      icvBatchError("status", "JSON 解析失敗", { attempt, status: response.status });
      throw err;
    }

    const done = (data.completed ?? 0) + (data.failed ?? 0);
    const total = data.total ?? fileCount;
  const completed = data.completed ?? 0;

    const close = icvBatchGroup(
      "status",
      `poll #${attempt + 1} HTTP ${response.status} (${(pollWall / 1000).toFixed(2)}s)`
    );
    icvBatchLog("status", "convert-batch-status 応答", {
      at: new Date().toISOString(),
      attempt: attempt + 1,
      pollWallSec: (pollWall / 1000).toFixed(3),
      elapsedSinceConvertAckSec: ((nowMs() - marks.convertAck) / 1000).toFixed(2),
      body: data,
    });
    close();

    icvBatchAgentQueueHint(completed, total, lastCompleted);
    lastCompleted = completed;
    hooks.onPoll?.(data);

    if (!response.ok) {
      icvBatchError("status", "HTTP エラー", data);
      throw new Error("変換状態の取得に失敗しました");
    }
    if (completed > 0 && marks.firstProgressAt == null) {
      marks.firstProgressAt = nowMs();
      icvBatchLog("status", "初回進捗（completed>0）", {
        completed,
        total,
        clickToFirstProgressMs:
          marks.uploadStart != null
            ? Math.round(marks.firstProgressAt - marks.uploadStart)
            : undefined,
        convertAckToFirstProgressMs: Math.round(
          marks.firstProgressAt - marks.convertAck
        ),
      });
    }

    if (
      data.ready ||
      data.status === "done" ||
      (total > 0 && done >= total)
    ) {
      return data;
    }
    if (done !== lastDone) {
      lastDone = done;
      pollInterval = BATCH_STATUS_POLL_MS_FAST;
    } else if (marks.statusPollMs / Math.max(1, marks.statusPollCount) < 400) {
      pollInterval = BATCH_STATUS_POLL_MS_FAST;
    } else {
      pollInterval = BATCH_STATUS_POLL_MS;
    }
    await sleep(pollInterval);
  }

  icvBatchError("status", "タイムアウト", {
    batchId,
    polls: marks.statusPollCount,
    files: fileMeta.map((f) => f.name),
  });
  throw new Error("変換の完了を待ちきれませんでした");
}

/**
 * @param {number} index
 * @param {{ batchId: string, format: string, quality: number, maxEdge: number }} payloadBase
 * @param {string} fileName
 */
async function fetchBatchItemOnce(index, payloadBase, fileName) {
  const t0 = nowMs();
  for (let attempt = 0; attempt < 120; attempt += 1) {
    const tReq = nowMs();
    const response = await fetch("/api/image-converter/convert-batch-item", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payloadBase, index }),
    });
    const reqMs = nowMs() - tReq;

    if (response.status === 202) {
      if (attempt === 0 || attempt % 5 === 0 || attempt > 15) {
        icvBatchLog("item", "ポーリング 202 変換中", {
          index,
          fileName,
          attempt: attempt + 1,
          reqSec: (reqMs / 1000).toFixed(3),
          body: { status: "converting" },
        });
      }
      await sleep(attempt < 10 ? 80 : 200);
      continue;
    }

    if (!response.ok) {
      let message = "サーバー変換に失敗しました";
      let body = null;
      try {
        body = await response.json();
        if (body?.error) message = body.error;
      } catch {
        /* ignore */
      }
      icvBatchError("item", message, {
        index,
        fileName,
        httpStatus: response.status,
        attempt: attempt + 1,
        body,
      });
      return { ok: false, error: message };
    }

    const result = await readBatchItemBlob(response);
    icvBatchLog("item", "GET 応答（本文取得）", {
      index,
      fileName,
      attempt: attempt + 1,
      httpStatus: response.status,
      totalSec: ((nowMs() - t0) / 1000).toFixed(2),
      ok: result.ok,
      bytes: result.ok ? result.blob.size : 0,
      error: result.ok ? undefined : result.error,
    });
    return result;
  }
  icvBatchError("item", "タイムアウト", { index, fileName, attempts: 120 });
  return { ok: false, error: "変換結果の取得がタイムアウトしました" };
}

/**
 * @param {Response} response
 */
async function readBatchItemBlob(response) {
  const mime = (response.headers.get("Content-Type") || "").split(";")[0].trim();
  if (mime === "application/json" || mime === "text/plain") {
    return { ok: false, error: "変換がまだ完了していません" };
  }
  const blob = await response.blob();
  if (!blob.size) {
    return { ok: false, error: "変換結果が空です" };
  }
  const outMime = mime || blob.type || "application/octet-stream";
  return { ok: true, blob, mime: outMime };
}