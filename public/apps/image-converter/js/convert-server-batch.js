/**
 * サーバー変換バッチ — 変換開始時に全ファイルを一括アップロードし NDJSON で結果を受け取る
 */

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

  const response = await fetch("/api/image-converter/convert-batch", {
    method: "POST",
    body: formData,
    credentials: "same-origin",
  });

  if (!response.ok) {
    let message = "サーバー一括変換に失敗しました";
    try {
      const data = await response.json();
      if (data?.error) message = data.error;
    } catch {
      /* ignore */
    }
    throw new Error(message);
  }

  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error("サーバーからの応答を読み取れません");
  }

  const decoder = new TextDecoder();
  let buffer = "";
  /** @type {Array<{ ok: true, blob: Blob, mime: string } | { ok: false, error: string } | null>} */
  const results = new Array(files.length).fill(null);

  const handleLine = async (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    /** @type {{ index?: number, ok?: boolean, error?: string, mime?: string, data?: string }} */
    const payload = JSON.parse(trimmed);
    const index = Number(payload.index);
    if (!Number.isFinite(index) || index < 0 || index >= files.length) return;

    if (payload.ok === true && payload.data) {
      const bytes = base64ToUint8Array(payload.data);
      const mime = payload.mime || "application/octet-stream";
      const result = { ok: true, blob: new Blob([bytes], { type: mime }), mime };
      results[index] = result;
      if (callbacks.onResult) await callbacks.onResult(index, result);
      return;
    }

    const result = {
      ok: false,
      error: payload.error || "変換に失敗しました",
    };
    results[index] = result;
    if (callbacks.onResult) await callbacks.onResult(index, result);
  };

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      await handleLine(line);
    }
  }
  if (buffer.trim()) {
    await handleLine(buffer);
  }

  return results;
}

/** @param {string} base64 */
function base64ToUint8Array(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}