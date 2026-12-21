/**
 * 選択項目のダウンロード（1GB 以下の複数ファイルはクライアント ZIP）
 */

import { zip } from "fflate";
import { apiRequest, fetchDownloadBlob, fetchDownloadInfo } from "./api.js";
import {
  downloadResumableLargeFile,
  isResumableDownloadSupported,
  openNativePresignedDownload,
  shouldUseResumableDownload,
} from "./download-large-resumable.js";
import { largeDownloadBannerEnter, largeDownloadBannerLeave } from "./download-large-banner.js";

const DOWNLOAD_GAP_MS = 250;
const ZIP_MAX_BYTES = 1024 * 1024 * 1024;
/** 個別ダウンロード時、このサイズ以下なら同時取得（選択範囲ダウンロード） */
const SMALL_FILE_MAX_BYTES = 100 * 1024 * 1024;
const SMALL_FILE_CONCURRENCY = 8;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** フォルダ内のファイルを再帰的に収集 */
async function collectFilesRecursive(dirPath, namePrefix) {
  const data = await apiRequest(`list?path=${encodeURIComponent(dirPath)}`);
  const results = [];

  for (const item of data.items ?? []) {
    const entryName = namePrefix ? `${namePrefix}/${item.name}` : item.name;
    if (item.type === "folder") {
      results.push(...(await collectFilesRecursive(item.path, entryName)));
    } else {
      results.push({
        storagePath: item.path,
        filename: entryName,
        sizeBytes: normalizeEntrySize(item.sizeBytes),
      });
    }
  }

  return results;
}

function normalizeEntrySize(sizeBytes) {
  if (typeof sizeBytes !== "number" || !Number.isFinite(sizeBytes) || sizeBytes < 0) {
    return null;
  }
  return sizeBytes;
}

/** 選択パスからダウンロード対象ファイル一覧を構築 */
export async function collectDownloadEntries(items) {
  const entries = [];
  const seen = new Set();

  for (const item of items) {
    if (item.type === "file") {
      if (!seen.has(item.path)) {
        seen.add(item.path);
        entries.push({
          storagePath: item.path,
          filename: item.name,
          sizeBytes: normalizeEntrySize(item.sizeBytes),
        });
      }
      continue;
    }

    const nested = await collectFilesRecursive(item.path, item.name);
    for (const entry of nested) {
      if (seen.has(entry.storagePath)) continue;
      seen.add(entry.storagePath);
      entries.push(entry);
    }
  }

  return entries;
}

function getEntriesTotalBytes(entries) {
  let total = 0;
  for (const entry of entries) {
    if (entry.sizeBytes === null) return null;
    total += entry.sizeBytes;
  }
  return total;
}

function canDownloadAsZip(entries) {
  if (entries.length <= 1) return false;
  const totalBytes = getEntriesTotalBytes(entries);
  if (totalBytes === null) return false;
  return totalBytes <= ZIP_MAX_BYTES;
}

/** 認証付きでファイル Blob を取得 */
async function fetchFileBlob(storagePath, options = {}) {
  return fetchDownloadBlob(storagePath, options);
}

/** Blob をローカルに保存 */
export function saveBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function toDownloadFilename(name) {
  return name.replace(/\//g, " - ");
}

function ensureUniqueZipPath(files, desiredPath) {
  if (!(desiredPath in files)) return desiredPath;
  const dot = desiredPath.lastIndexOf(".");
  const base = dot > 0 ? desiredPath.slice(0, dot) : desiredPath;
  const ext = dot > 0 ? desiredPath.slice(dot) : "";
  let index = 2;
  while (`${base} (${index})${ext}` in files) {
    index += 1;
  }
  return `${base} (${index})${ext}`;
}

function buildZipFilename() {
  const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
  return `download-${stamp}.zip`;
}

async function shouldDownloadResumable(storagePath, sizeBytes) {
  if (shouldUseResumableDownload(sizeBytes)) {
    return true;
  }
  if (sizeBytes != null) {
    return false;
  }
  const info = await fetchDownloadInfo(storagePath);
  return shouldUseResumableDownload(info.sizeBytes);
}

/** 単一ファイルをダウンロード */
export async function downloadSingleFile(storagePath, filename, options = {}) {
  const name = filename ?? storagePath.split("/").pop() ?? "download";
  const { onFileStart, onFileProgress, onFileComplete, onFilePreparing, sizeBytes } = options;
  const hasProgressUi = Boolean(
    onFileStart || onFileProgress || onFileComplete || onFilePreparing
  );

  try {
    const useResumable =
      hasProgressUi && (await shouldDownloadResumable(storagePath, sizeBytes));

    if (useResumable) {
      largeDownloadBannerEnter(`${name} をダウンロードしています…`);
      try {
        if (isResumableDownloadSupported()) {
          await downloadResumableLargeFile(storagePath, name, {
            onFilePreparing,
            onFileStart,
            onFileProgress,
            sizeBytes,
          });
        } else {
          onFilePreparing?.(storagePath, { phase: "native" });
          const opened = await openNativePresignedDownload(storagePath, name);
          if (opened.mode !== "direct") {
            throw new Error(
              "大容量の再開付きダウンロードには R2 直接取得の設定が必要です。Chrome / Edge をお試しください。"
            );
          }
          onFileStart?.(storagePath, { filename: name, totalBytes: sizeBytes ?? null });
        }
        onFileComplete?.(storagePath, { ok: true });
      } finally {
        largeDownloadBannerLeave();
      }
      return;
    }

    if (!hasProgressUi) {
      try {
        const info = await fetchDownloadInfo(storagePath);
        if (info.mode === "direct" && info.url) {
          const a = document.createElement("a");
          a.href = info.url;
          a.download = name;
          a.rel = "noopener";
          document.body.appendChild(a);
          a.click();
          a.remove();
          onFileComplete?.(storagePath, { ok: true });
          return;
        }
      } catch {
        // presigned 未設定時はプロキシへフォールバック
      }
    }

    onFileStart?.(storagePath, { filename: name, totalBytes: sizeBytes ?? null });

    const blob = await fetchFileBlob(storagePath, {
      onProgress: (detail) => onFileProgress?.(storagePath, detail),
    });
    saveBlob(blob, name);
    onFileComplete?.(storagePath, { ok: true });
  } catch (error) {
    onFileComplete?.(storagePath, {
      ok: false,
      error: error instanceof Error ? error : new Error("ダウンロードに失敗しました"),
    });
    throw error;
  }
}

/** 複数ファイルを ZIP にまとめてダウンロード */
async function downloadEntriesAsZip(entries, options = {}) {
  const { onProgress } = options;
  const files = {};

  const { onFileStart, onFileProgress, onFileComplete } = options;

  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    onProgress?.(i, entries.length, entry.filename);
    onFileStart?.(entry.storagePath, {
      filename: entry.filename,
      totalBytes: entry.sizeBytes,
    });
    try {
      const blob = await fetchFileBlob(entry.storagePath, {
        onProgress: (detail) => onFileProgress?.(entry.storagePath, detail),
      });
      const data = new Uint8Array(await blob.arrayBuffer());
      const zipPath = ensureUniqueZipPath(files, entry.filename);
      files[zipPath] = data;
      onFileComplete?.(entry.storagePath, { ok: true });
    } catch (error) {
      onFileComplete?.(entry.storagePath, {
        ok: false,
        error: error instanceof Error ? error : new Error("ダウンロードに失敗しました"),
      });
      throw error;
    }
    onProgress?.(i + 1, entries.length, entry.filename);
  }

  onProgress?.(entries.length, entries.length, "ZIP を作成中…");

  const zipped = await new Promise((resolve, reject) => {
    zip(files, (err, data) => {
      if (err) reject(err);
      else resolve(data);
    });
  });

  const zipBlob = new Blob([zipped], { type: "application/zip" });
  saveBlob(zipBlob, buildZipFilename());
  return { count: entries.length, mode: "zip" };
}

function isSmallFileEntry(entry) {
  return (
    entry.sizeBytes !== null &&
    entry.sizeBytes <= SMALL_FILE_MAX_BYTES
  );
}

/** 100MB 以下は最大8件並列、それより大きい／サイズ不明は1件ずつ */
async function downloadEntriesSequentially(entries, options = {}) {
  const { onProgress, onFileStart, onFileProgress, onFileComplete } = options;
  let completed = 0;

  const downloadEntry = async (entry) => {
    await downloadSingleFile(entry.storagePath, toDownloadFilename(entry.filename), {
      onFileStart,
      onFileProgress,
      onFileComplete,
      sizeBytes: entry.sizeBytes,
    });
    completed += 1;
    onProgress?.(completed, entries.length, entry.filename);
  };

  const inflight = new Set();

  const waitForPoolSlot = async () => {
    while (inflight.size >= SMALL_FILE_CONCURRENCY) {
      await Promise.race(inflight);
    }
  };

  const waitForAllInFlight = async () => {
    while (inflight.size > 0) {
      await Promise.race(inflight);
    }
  };

  const startSmallDownload = (entry) => {
    const task = downloadEntry(entry).finally(() => {
      inflight.delete(task);
    });
    inflight.add(task);
  };

  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    if (isSmallFileEntry(entry)) {
      await waitForPoolSlot();
      startSmallDownload(entry);
      continue;
    }

    await waitForAllInFlight();
    await downloadEntry(entry);
    if (i < entries.length - 1) {
      await sleep(DOWNLOAD_GAP_MS);
    }
  }

  await waitForAllInFlight();

  return { count: entries.length, mode: "sequential" };
}

/** 選択項目をダウンロード（条件により ZIP または個別） */
export async function downloadItems(items, options = {}) {
  const entries = await collectDownloadEntries(items);

  if (entries.length === 0) {
    throw new Error("ダウンロードできるファイルがありません");
  }

  if (entries.length === 1) {
    const entry = entries[0];
    await downloadSingleFile(entry.storagePath, entry.filename, {
      onFileStart: options.onFileStart,
      onFileProgress: options.onFileProgress,
      onFileComplete: options.onFileComplete,
      sizeBytes: entry.sizeBytes,
    });
    options.onProgress?.(1, 1, entry.filename);
    return { count: 1, mode: "single" };
  }

  if (canDownloadAsZip(entries)) {
    return downloadEntriesAsZip(entries, options);
  }

  return downloadEntriesSequentially(entries, options);
}

/** @deprecated downloadItems を使用 */
export async function downloadItemsSequentially(items, options = {}) {
  return downloadItems(items, options);
}
