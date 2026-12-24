/**
 * サーバー変換バッチ — 一括アップロード後、Hub 上で並列変換（各結果はバイナリ GET）
 */

import { mapPool } from "./async-pool.js";

/** Hub / Agent と揃える並列数 */
export const SERVER_BATCH_CONVERT_PARALLEL = 16;

/**
 * @param {File[]} files
 * @param {{
 *   format: import('./convert-core.js').RasterFormat,
 *   quality: number,
 *   maxEdge: number,
 * }} options
 * @param {{ onResult?: (index: number, result: { ok: true, blob: Blob, mime: string } | { ok: false, error: string }) => void | Promise<void> }} [callbacks]
 */
export async function convertServerImageBatch(files, options, callbacks = {}) {
  if (files.length === 0) return [];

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

  const indices = files.map((_, index) => index);
  /** @type {Array<{ ok: true, blob: Blob, mime: string } | { ok: false, error: string } | null>} */
  const results = new Array(files.length).fill(null);

  try {
    await mapPool(indices, SERVER_BATCH_CONVERT_PARALLEL, async (index) => {
      let result;
      try {
        const response = await fetch("/api/image-converter/convert-batch-item", {
          method: "POST",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            batchId,
            index,
            format: options.format,
            quality: options.quality,
            maxEdge: options.maxEdge || 0,
          }),
        });

        if (!response.ok) {
          let message = "サーバー変換に失敗しました";
          try {
            const data = await response.json();
            if (data?.error) message = data.error;
          } catch {
            /* ignore */
          }
          result = { ok: false, error: message };
        } else {
          const blob = await response.blob();
          if (!blob.size) {
            result = { ok: false, error: "変換結果が空です" };
          } else {
            const mime = response.headers.get("Content-Type") || blob.type || "application/octet-stream";
            result = { ok: true, blob, mime };
          }
        }
      } catch (error) {
        result = {
          ok: false,
          error: error instanceof Error ? error.message : "サーバー変換に失敗しました",
        };
      }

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