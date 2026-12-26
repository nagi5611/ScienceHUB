/**
 * サーバー変換バッチ — アップロード直後に Hub で変換開始 → バッチ状態を軽量ポーリング → 一括ダウンロード
 */

import { mapPool } from "./async-pool.js";

/** デプロイ識別（古いバンドル検知用） */
export const SERVER_BATCH_CLIENT_BUILD = "20251226c";

export const SERVER_BATCH_POLL_PARALLEL = 24;

const BATCH_STATUS_POLL_MS = 150;
const BATCH_STATUS_MAX_ATTEMPTS = 600;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * @param {File[]} files
 * @param {{
 *   format: import('./convert-core.js').RasterFormat,
 *   quality: number,
 *   maxEdge: number,
 *   onPhase?: (phase: 'upload' | 'convert' | 'download') => void,
 * }} options
 * @param {{ onResult?: (index: number, result: { ok: true, blob: Blob, mime: string } | { ok: false, error: string }) => void | Promise<void> }} [callbacks]
 */
export async function convertServerImageBatch(files, options, callbacks = {}) {
  if (files.length === 0) return [];

  options.onPhase?.("upload");

  const formData = new FormData();
  for (const file of files) {
    formData.append("file", file);
  }
  formData.append("format", options.format);
  formData.append("quality", String(options.quality));
  formData.append("maxEdge", String(options.maxEdge || 0));

  const ingestRes = await fetch("/api/image-converter/convert-batch", {
    method: "POST",
    body: formData,
    credentials: "same-origin",
  });

  if (!ingestRes.ok) {
    let message = "サーバーへの一括送信に失敗しました";
    try {
      const data = await ingestRes.json();
      if (data?.error) message = data.error;
    } catch {
      /* ignore */
    }
    throw new Error(message);
  }

  const ingest = await ingestRes.json();
  const batchId = ingest.batchId;
  if (!batchId) {
    throw new Error("バッチ ID を取得できませんでした");
  }

  if (!ingest.convertStarted) {
    const startRes = await fetch("/api/image-converter/convert-batch-start", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        batchId,
        format: options.format,
        quality: options.quality,
        maxEdge: options.maxEdge || 0,
      }),
    });
    if (!startRes.ok) {
      let message = "サーバーでの並列変換の開始に失敗しました";
      try {
        const data = await startRes.json();
        if (data?.error) message = data.error;
      } catch {
        /* ignore */
      }
      throw new Error(message);
    }
  }

  const payloadBase = {
    batchId,
    format: options.format,
    quality: options.quality,
    maxEdge: options.maxEdge || 0,
  };

  options.onPhase?.("convert");
  await waitForBatchReady(batchId, files.length, payloadBase);

  options.onPhase?.("download");

  const indices = files.map((_, index) => index);

  /** @type {Array<{ ok: true, blob: Blob, mime: string } | { ok: false, error: string } | null>} */
  const results = new Array(files.length).fill(null);

  try {
    await mapPool(indices, SERVER_BATCH_POLL_PARALLEL, async (index) => {
      const result = await fetchBatchItemOnce(index, payloadBase);
      results[index] = result;
      if (callbacks.onResult) {
        await callbacks.onResult(index, result);
      }
    });
  } finally {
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
 * @param {string} batchId
 * @param {number} fileCount
 * @param {{ batchId: string, format: string, quality: number, maxEdge: number }} payloadBase
 */
async function waitForBatchReady(batchId, fileCount, payloadBase) {
  for (let attempt = 0; attempt < BATCH_STATUS_MAX_ATTEMPTS; attempt += 1) {
    const response = await fetch(
      `/api/image-converter/convert-batch-status?batchId=${encodeURIComponent(batchId)}`,
      { credentials: "same-origin", cache: "no-store" }
    );
    if (!response.ok) {
      throw new Error("変換状態の取得に失敗しました");
    }
    const data = await response.json();
    const done = (data.completed ?? 0) + (data.failed ?? 0);
    const total = data.total ?? fileCount;
    if (data.ready || (total > 0 && done >= total)) {
      return data;
    }
    if (attempt > 0 && attempt % 20 === 0) {
      const probe = await probeBatchItemsReady(fileCount, payloadBase);
      if (probe.ready >= fileCount) {
        return { batchId, ready: true, completed: probe.ready, total: fileCount };
      }
    }
    await sleep(BATCH_STATUS_POLL_MS);
  }

  const probe = await probeBatchItemsReady(fileCount, payloadBase);
  if (probe.ready >= fileCount) {
    return { batchId, ready: true, completed: probe.ready, total: fileCount };
  }

  throw new Error("変換の完了を待ちきれませんでした");
}

/**
 * @param {number} fileCount
 * @param {{ batchId: string, format: string, quality: number, maxEdge: number }} payloadBase
 */
async function probeBatchItemsReady(fileCount, payloadBase) {
  let ready = 0;
  await mapPool(
    Array.from({ length: fileCount }, (_, index) => index),
    SERVER_BATCH_POLL_PARALLEL,
    async (index) => {
      const response = await fetch("/api/image-converter/convert-batch-item", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payloadBase, index }),
      });
      if (response.ok && response.status !== 202) {
        ready += 1;
      }
    }
  );
  return { ready };
}

/**
 * @param {number} index
 * @param {{ batchId: string, format: string, quality: number, maxEdge: number }} payloadBase
 */
async function fetchBatchItemOnce(index, payloadBase) {
  const response = await fetch("/api/image-converter/convert-batch-item", {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...payloadBase, index }),
  });

  if (response.status === 202) {
    await sleep(80);
    const retry = await fetch("/api/image-converter/convert-batch-item", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payloadBase, index }),
    });
    if (!retry.ok) {
      return { ok: false, error: "サーバー変換に失敗しました" };
    }
    return readBatchItemBlob(retry);
  }

  if (!response.ok) {
    let message = "サーバー変換に失敗しました";
    try {
      const data = await response.json();
      if (data?.error) message = data.error;
    } catch {
      /* ignore */
    }
    return { ok: false, error: message };
  }

  return readBatchItemBlob(response);
}

/**
 * @param {Response} response
 */
async function readBatchItemBlob(response) {
  const blob = await response.blob();
  if (!blob.size) {
    return { ok: false, error: "変換結果が空です" };
  }
  const mime = response.headers.get("Content-Type") || blob.type || "application/octet-stream";
  return { ok: true, blob, mime };
}