/**
 * 外部共有フォルダ向けマルチパートアップロード（クラウドストレージ upload.js 相当）
 */

const MULTIPART_THRESHOLD = 30 * 1024 * 1024;
const MULTIPART_CONCURRENT_BUDGET = 300 * 1024 * 1024;
const PARALLEL_SMALL_FILES = 8;
const PROGRESS_TICK_MS = 500;

function tokenQuery(token) {
  return `token=${encodeURIComponent(token)}`;
}

async function apiJson(path, options = {}) {
  const response = await fetch(`/api/storage/${path}`, options);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error ?? "リクエストに失敗しました");
  }
  return data;
}

function xhrPut(url, body, options = {}) {
  const { onProgress, parseJson = false } = options;
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", url);
    if (body instanceof Blob && body.type) {
      xhr.setRequestHeader("Content-Type", body.type);
    }
    xhr.upload.addEventListener("progress", (e) => {
      if (e.lengthComputable && typeof onProgress === "function") {
        onProgress(e.loaded, e.total);
      }
    });
    xhr.addEventListener("load", () => {
      if (xhr.status < 200 || xhr.status >= 300) {
        let message = `アップロードに失敗しました (${xhr.status})`;
        if (parseJson && xhr.responseText) {
          try {
            const data = JSON.parse(xhr.responseText);
            if (data.error) message = data.error;
          } catch {
            /* ignore */
          }
        }
        reject(new Error(message));
        return;
      }
      if (parseJson) {
        try {
          resolve(JSON.parse(xhr.responseText || "{}"));
          return;
        } catch {
          reject(new Error("アップロード応答の解析に失敗しました"));
          return;
        }
      }
      resolve({ etag: xhr.getResponseHeader("ETag") });
    });
    xhr.addEventListener("error", () => reject(new Error("アップロードに失敗しました")));
    xhr.addEventListener("abort", () => reject(new Error("アップロードが中断されました")));
    xhr.send(body);
  });
}

function createUploadByteTracker(totalBytes) {
  let completedBytes = 0;
  const inFlight = new Map();

  function getBytesUploaded() {
    let sum = completedBytes;
    for (const loaded of inFlight.values()) {
      sum += loaded;
    }
    return Math.min(sum, totalBytes);
  }

  return {
    getBytesUploaded,
    setInFlight(id, loaded) {
      inFlight.set(id, loaded);
    },
    clearInFlight(id) {
      inFlight.delete(id);
    },
    addCompleted(bytes) {
      completedBytes += bytes;
    },
  };
}

async function uploadSimpleDirect(token, sessionId, file, tracker) {
  const tq = tokenQuery(token);
  const { url } = await apiJson(
    `external-share/upload/url?${tq}&sessionId=${encodeURIComponent(sessionId)}`
  );
  const flightId = "simple";
  const { etag } = await xhrPut(url, file, {
    onProgress: (loaded) => tracker.setInFlight(flightId, loaded),
  });
  if (!etag && file.size > 0) {
    throw new Error("アップロードの ETag が取得できませんでした");
  }
  tracker.clearInFlight(flightId);
  tracker.addCompleted(file.size);
  return apiJson(`external-share/upload/complete?${tq}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId }),
  });
}

async function uploadSimpleProxy(token, sessionId, file, tracker) {
  const tq = tokenQuery(token);
  const flightId = "simple";
  await xhrPut(
    `/api/storage/external-share/upload/simple?${tq}&sessionId=${encodeURIComponent(sessionId)}`,
    file,
    {
      parseJson: true,
      onProgress: (loaded) => tracker.setInFlight(flightId, loaded),
    }
  );
  tracker.clearInFlight(flightId);
  tracker.addCompleted(file.size);
  return apiJson(`external-share/upload/complete?${tq}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId }),
  });
}

async function uploadPartsDirect(token, sessionId, file, partSize, totalParts, parallel, tracker, onPartComplete) {
  const tq = tokenQuery(token);
  const uploadedParts = [];
  let completedParts = 0;

  async function uploadOne(partNumber) {
    const start = (partNumber - 1) * partSize;
    const end = Math.min(start + partSize, file.size);
    const chunk = file.slice(start, end);
    const flightId = `part-${partNumber}`;
    const { url } = await apiJson(
      `external-share/upload/part-url?${tq}&sessionId=${encodeURIComponent(sessionId)}&partNumber=${partNumber}`
    );
    const { etag } = await xhrPut(url, chunk, {
      onProgress: (loaded) => tracker.setInFlight(flightId, loaded),
    });
    if (!etag) throw new Error(`パート ${partNumber} の ETag が取得できませんでした`);
    tracker.clearInFlight(flightId);
    tracker.addCompleted(chunk.size);
    uploadedParts.push({ partNumber, etag });
    completedParts += 1;
    onPartComplete?.({ completedParts, bytesUploaded: tracker.getBytesUploaded(), totalParts });
  }

  const queue = Array.from({ length: totalParts }, (_, i) => i + 1);
  const workers = Array.from({ length: Math.min(parallel, totalParts) }, async () => {
    while (queue.length > 0) {
      const partNumber = queue.shift();
      if (partNumber === undefined) break;
      await uploadOne(partNumber);
    }
  });
  await Promise.all(workers);
  uploadedParts.sort((a, b) => a.partNumber - b.partNumber);
  return uploadedParts;
}

async function uploadPartsProxy(token, sessionId, file, partSize, totalParts, parallel, tracker, onPartComplete) {
  const tq = tokenQuery(token);
  const uploadedParts = [];
  let completedParts = 0;

  async function uploadOne(partNumber) {
    const start = (partNumber - 1) * partSize;
    const end = Math.min(start + partSize, file.size);
    const chunk = file.slice(start, end);
    const flightId = `part-${partNumber}`;
    const part = await xhrPut(
      `/api/storage/external-share/upload/part?${tq}&sessionId=${encodeURIComponent(sessionId)}&partNumber=${partNumber}`,
      chunk,
      { parseJson: true, onProgress: (loaded) => tracker.setInFlight(flightId, loaded) }
    );
    tracker.clearInFlight(flightId);
    tracker.addCompleted(chunk.size);
    uploadedParts.push(part);
    completedParts += 1;
    onPartComplete?.({ completedParts, bytesUploaded: tracker.getBytesUploaded(), totalParts });
  }

  const queue = Array.from({ length: totalParts }, (_, i) => i + 1);
  const workers = Array.from({ length: Math.min(parallel, totalParts) }, async () => {
    while (queue.length > 0) {
      const partNumber = queue.shift();
      if (partNumber === undefined) break;
      await uploadOne(partNumber);
    }
  });
  await Promise.all(workers);
  uploadedParts.sort((a, b) => a.partNumber - b.partNumber);
  return uploadedParts;
}

async function runParallelQueue(items, concurrency, worker) {
  const queue = [...items];
  const workers = Array.from({ length: Math.min(concurrency, queue.length) }, async () => {
    while (queue.length > 0) {
      const item = queue.shift();
      if (item === undefined) break;
      await worker(item);
    }
  });
  await Promise.all(workers);
}

async function runMultipartBudgetQueue(items, budgetBytes, worker) {
  if (items.length === 0) return;
  const queue = [...items];
  const running = new Set();
  let activeBytes = 0;

  await new Promise((resolve) => {
    const pump = () => {
      while (queue.length > 0) {
        const item = queue[0];
        const size = item.size;
        if (activeBytes > 0 && activeBytes + size > budgetBytes) break;
        queue.shift();
        activeBytes += size;
        const p = worker(item).finally(() => {
          activeBytes -= size;
          running.delete(p);
          if (running.size === 0 && queue.length === 0) resolve();
          else pump();
        });
        running.add(p);
      }
      if (running.size === 0 && queue.length === 0) resolve();
    };
    pump();
  });
}

/** 1 ファイルをアップロード */
export async function uploadExternalShareFile(token, file, callbacks = {}) {
  const { onInit, onProgress } = callbacks;

  const init = await apiJson("external-share/upload/init", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token, filename: file.name, size: file.size }),
  });

  onInit?.(init);

  const totalBytes = file.size;
  const tracker = createUploadByteTracker(totalBytes);
  let speedBps = 0;
  let lastSnap = { bytes: 0, time: performance.now() };
  let progressTimer = null;
  let completedParts = 0;
  const tq = tokenQuery(token);
  let sessionToAbort = init.sessionId;

  const report = (extra = {}) => {
    const bytesUploaded = tracker.getBytesUploaded();
    const now = performance.now();
    const elapsedSec = (now - lastSnap.time) / 1000;
    if (elapsedSec >= 0.25 && bytesUploaded > lastSnap.bytes) {
      const instant = (bytesUploaded - lastSnap.bytes) / elapsedSec;
      speedBps = speedBps > 0 ? speedBps * 0.65 + instant * 0.35 : instant;
      lastSnap = { bytes: bytesUploaded, time: now };
    }
    const percent = totalBytes > 0 ? Math.round((bytesUploaded / totalBytes) * 100) : 0;
    onProgress?.({
      percent,
      bytesUploaded,
      totalBytes,
      speedBps,
      partSize: init.partSize,
      totalParts: init.totalParts,
      parallel: init.parallel,
      mode: init.mode,
      directUpload: init.directUpload,
      completedParts,
      ...extra,
    });
  };

  const startProgressTicker = () => {
    if (progressTimer !== null) return;
    progressTimer = window.setInterval(() => report({ phase: "uploading" }), PROGRESS_TICK_MS);
    report({ phase: "uploading" });
  };

  const stopProgressTicker = () => {
    if (progressTimer !== null) {
      window.clearInterval(progressTimer);
      progressTimer = null;
    }
  };

  try {
    startProgressTicker();

    if (init.mode === "simple") {
      const result = init.directUpload
        ? await uploadSimpleDirect(token, init.sessionId, file, tracker)
        : await uploadSimpleProxy(token, init.sessionId, file, tracker);
      completedParts = 1;
      report({ phase: "complete", completedParts: 1 });
      sessionToAbort = null;
      return result;
    }

    const uploadParts = init.directUpload ? uploadPartsDirect : uploadPartsProxy;
    const parts = await uploadParts(
      token,
      init.sessionId,
      file,
      init.partSize,
      init.totalParts,
      init.parallel,
      tracker,
      ({ completedParts: done, bytesUploaded }) => {
        completedParts = done;
        lastSnap = { bytes: bytesUploaded, time: performance.now() };
        report({ phase: "uploading", completedParts: done });
      }
    );

    completedParts = init.totalParts;
    report({ phase: "completing", completedParts: init.totalParts });
    const result = await apiJson(`external-share/upload/complete?${tq}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId: init.sessionId,
        parts,
        directUpload: Boolean(init.directUpload),
      }),
    });
    report({ phase: "complete", completedParts: init.totalParts });
    sessionToAbort = null;
    return result;
  } catch (err) {
    if (sessionToAbort) {
      await apiJson(`external-share/upload/abort?${tq}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: sessionToAbort }),
      }).catch(() => {});
    }
    throw err;
  } finally {
    stopProgressTicker();
  }
}

/** 複数ファイル（外部共有フォルダ直下のみ） */
export async function uploadExternalShareFiles(token, files, callbacks = {}) {
  const { onFileProgress, onFileComplete, onBatchStart, onFileStart } = callbacks;
  const list = [...files];
  const smallFiles = [];
  const largeFiles = [];
  for (const file of list) {
    if (file.size > MULTIPART_THRESHOLD) largeFiles.push(file);
    else smallFiles.push(file);
  }

  const uploadOne = async (file) => {
    try {
      const result = await uploadExternalShareFile(token, file, {
        onInit: (initInfo) => onFileStart?.(file, initInfo),
        onProgress: (detail) => onFileProgress?.(file, detail),
      });
      onFileComplete?.(file, { ok: true, result });
    } catch (error) {
      onFileComplete?.(file, { ok: false, error });
    }
  };

  if (smallFiles.length > 0) {
    onBatchStart?.({ type: "small", count: smallFiles.length, parallel: PARALLEL_SMALL_FILES });
    await runParallelQueue(smallFiles, PARALLEL_SMALL_FILES, uploadOne);
  }

  if (largeFiles.length > 0) {
    onBatchStart?.({
      type: "multipart",
      count: largeFiles.length,
      budgetBytes: MULTIPART_CONCURRENT_BUDGET,
    });
    await runMultipartBudgetQueue(largeFiles, MULTIPART_CONCURRENT_BUDGET, uploadOne);
  }
}