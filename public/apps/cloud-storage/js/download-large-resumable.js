/**
 * 1GB 以上: Range チャンク + File System Access API で再開保証付きダウンロード
 */

import { fetchDownloadInfo } from "./api.js";
import { largeDownloadBannerUpdate } from "./download-large-banner.js";

/** サーバー constants.LARGE_DOWNLOAD_THRESHOLD_BYTES と同じ */
export const LARGE_DOWNLOAD_THRESHOLD_BYTES = 1024 * 1024 * 1024;

const CHUNK_BYTES = 32 * 1024 * 1024;
const PRESIGN_REFRESH_MARGIN_MS = 2 * 60 * 1000;
const DB_NAME = "sciencehub-cs-resumable-downloads";
const DB_VERSION = 1;

/** 再開付きダウンロードが使える環境か */
export function isResumableDownloadSupported() {
  return (
    typeof window.showSaveFilePicker === "function" &&
    typeof indexedDB !== "undefined"
  );
}

export function shouldUseResumableDownload(sizeBytes) {
  return (
    typeof sizeBytes === "number" &&
    Number.isFinite(sizeBytes) &&
    sizeBytes >= LARGE_DOWNLOAD_THRESHOLD_BYTES
  );
}

function openDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("handles")) {
        db.createObjectStore("handles");
      }
      if (!db.objectStoreNames.contains("sessions")) {
        db.createObjectStore("sessions");
      }
    };
  });
}

async function idbGet(storeName, key) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, "readonly");
    const req = tx.objectStore(storeName).get(key);
    req.onerror = () => reject(req.error);
    req.onsuccess = () => resolve(req.result);
  });
}

async function idbPut(storeName, key, value) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, "readwrite");
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.objectStore(storeName).put(value, key);
  });
}

async function idbDelete(storeName, key) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, "readwrite");
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.objectStore(storeName).delete(key);
  });
}

async function ensureFileHandlePermission(fileHandle) {
  if (!fileHandle?.queryPermission) return true;
  let perm = await fileHandle.queryPermission({ mode: "readwrite" });
  if (perm === "granted") return true;
  if (fileHandle.requestPermission) {
    perm = await fileHandle.requestPermission({ mode: "readwrite" });
  }
  return perm === "granted";
}

async function getOrCreateFileHandle(storagePath, filename, options = {}) {
  const { forceNew } = options;
  if (!forceNew) {
    const stored = await idbGet("handles", storagePath);
    if (stored && (await ensureFileHandlePermission(stored))) {
      return stored;
    }
  }

  const fileHandle = await window.showSaveFilePicker({
    suggestedName: filename,
  });
  await idbPut("handles", storagePath, fileHandle);
  return fileHandle;
}

async function openPartialFileForResume(storagePath) {
  if (typeof window.showOpenFilePicker !== "function") {
    return null;
  }
  const [handle] = await window.showOpenFilePicker({
    multiple: false,
  });
  if (!handle || !(await ensureFileHandlePermission(handle))) {
    throw new Error("保存ファイルへの書き込み権限が必要です");
  }
  await idbPut("handles", storagePath, handle);
  return handle;
}

async function readDownloadedBytes(fileHandle) {
  const file = await fileHandle.getFile();
  return file.size;
}

async function persistSession(storagePath, session) {
  await idbPut("sessions", storagePath, {
    ...session,
    updatedAt: Date.now(),
  });
}

async function clearSession(storagePath) {
  await Promise.all([
    idbDelete("sessions", storagePath),
    idbDelete("handles", storagePath),
  ]);
}

async function refreshPresignedUrl(storagePath, signal) {
  const info = await fetchDownloadInfo(storagePath, { signal });
  if (info.mode !== "direct" || !info.url) {
    throw new Error(
      "大容量ダウンロードには R2 直接取得（presigned URL）の設定が必要です"
    );
  }
  return {
    url: info.url,
    expiresAt: Date.now() + (info.expiresIn ?? 3600) * 1000,
    sizeBytes: info.sizeBytes ?? null,
  };
}

/**
 * 1GB 以上の単一ファイルを再開可能で保存する。
 * @param {string} storagePath
 * @param {string} filename
 * @param {{ onFilePreparing?: Function, onFileStart?: Function, onFileProgress?: Function, sizeBytes?: number | null, signal?: AbortSignal, resume?: boolean }} options
 */
export async function downloadResumableLargeFile(storagePath, filename, options = {}) {
  if (!isResumableDownloadSupported()) {
    throw new Error(
      "このブラウザでは再開付き大容量ダウンロードに対応していません。Chrome / Edge の最新版をご利用ください。"
    );
  }

  const {
    onFilePreparing,
    onFileStart,
    onFileProgress,
    sizeBytes: hintSizeBytes,
    signal,
    resume = false,
  } = options;

  onFilePreparing?.(storagePath, { phase: "url" });
  largeDownloadBannerUpdate("ダウンロード URL を準備しています…");

  let presign = await refreshPresignedUrl(storagePath, signal);
  let totalBytes =
    presign.sizeBytes ?? hintSizeBytes ?? (await idbGet("sessions", storagePath))?.totalBytes ?? null;

  onFilePreparing?.(storagePath, { phase: "file" });
  largeDownloadBannerUpdate("保存先ファイルを開いています…");

  let fileHandle;
  if (resume) {
    fileHandle = (await idbGet("handles", storagePath)) ?? (await openPartialFileForResume(storagePath));
  } else {
    const existingSession = await idbGet("sessions", storagePath);
    const existingHandle = await idbGet("handles", storagePath);
    if (
      existingSession &&
      existingHandle &&
      existingSession.downloadedBytes > 0 &&
      (totalBytes == null || existingSession.downloadedBytes < totalBytes)
    ) {
      fileHandle = existingHandle;
    } else {
      fileHandle = await getOrCreateFileHandle(storagePath, filename);
    }
  }

  if (!(await ensureFileHandlePermission(fileHandle))) {
    throw new Error("保存先ファイルへの権限がありません");
  }

  let downloadedBytes = await readDownloadedBytes(fileHandle);

  if (totalBytes != null && downloadedBytes >= totalBytes) {
    await clearSession(storagePath);
    onFileStart?.(storagePath, { filename, totalBytes });
    onFileProgress?.(storagePath, { loaded: totalBytes, total: totalBytes, percent: 100 });
    return { totalBytes, downloadedBytes: totalBytes };
  }

  onFileStart?.(storagePath, { filename, totalBytes });

  await persistSession(storagePath, {
    storagePath,
    filename,
    totalBytes,
    downloadedBytes,
  });

  const writable = await fileHandle.createWritable({ keepExistingData: true });
  if (downloadedBytes > 0) {
    if (typeof writable.seek !== "function") {
      throw new Error("このブラウザではファイル途中からの再開に対応していません");
    }
    await writable.seek(downloadedBytes);
  }

  try {
    while (totalBytes == null || downloadedBytes < totalBytes) {
      if (signal?.aborted) {
        throw new DOMException("Aborted", "AbortError");
      }

      if (Date.now() >= presign.expiresAt - PRESIGN_REFRESH_MARGIN_MS) {
        presign = await refreshPresignedUrl(storagePath, signal);
        if (presign.sizeBytes != null) {
          totalBytes = presign.sizeBytes;
        }
      }

      const rangeEnd =
        totalBytes != null
          ? Math.min(downloadedBytes + CHUNK_BYTES - 1, totalBytes - 1)
          : downloadedBytes + CHUNK_BYTES - 1;

      const response = await fetch(presign.url, {
        method: "GET",
        headers: { Range: `bytes=${downloadedBytes}-${rangeEnd}` },
        signal,
      });

      if (response.status === 416) {
        if (totalBytes != null && downloadedBytes >= totalBytes) break;
        throw new Error("ダウンロード位置がファイル末尾を超えています");
      }

      if (!(response.status === 206 || response.status === 200)) {
        throw new Error(`チャンク取得に失敗しました (HTTP ${response.status})`);
      }

      const chunk = await response.arrayBuffer();
      if (chunk.byteLength === 0) break;

      await writable.write(chunk);
      downloadedBytes += chunk.byteLength;

      if (totalBytes == null && response.status === 200) {
        totalBytes = downloadedBytes;
      }

      await persistSession(storagePath, {
        storagePath,
        filename,
        totalBytes,
        downloadedBytes,
      });

      const percent =
        totalBytes != null ? Math.min(100, Math.round((downloadedBytes / totalBytes) * 100)) : null;
      onFileProgress?.(storagePath, {
        loaded: downloadedBytes,
        total: totalBytes,
        percent,
      });

      if (percent != null) {
        largeDownloadBannerUpdate(`ダウンロード中 ${percent}%（再開対応）`);
      } else {
        largeDownloadBannerUpdate("ダウンロード中…（再開対応）");
      }

      if (chunk.byteLength < CHUNK_BYTES && totalBytes != null && downloadedBytes >= totalBytes) {
        break;
      }
      if (response.status === 200 && chunk.byteLength < CHUNK_BYTES) {
        break;
      }
    }

    await writable.close();
    await clearSession(storagePath);
    return { totalBytes, downloadedBytes };
  } catch (error) {
    try {
      await writable.close();
    } catch {
      /* ignore */
    }
    await persistSession(storagePath, {
      storagePath,
      filename,
      totalBytes,
      downloadedBytes,
    });
    throw error;
  }
}

/** presigned を開くだけ（非対応ブラウザ向けフォールバック） */
export async function openNativePresignedDownload(storagePath, filename) {
  const info = await fetchDownloadInfo(storagePath);
  if (info.mode === "direct" && info.url) {
    const a = document.createElement("a");
    a.href = info.url;
    a.download = filename;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    return { mode: "direct" };
  }
  return { mode: info.mode ?? "proxy" };
}