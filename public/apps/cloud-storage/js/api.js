/**
 * クラウドストレージ API クライアント
 */

import { redirectToLogin } from "./auth-redirect.js";

function handleUnauthorized() {
  redirectToLogin();
}

/** ダウンロード情報（presigned またはプロキシ） */
export async function fetchDownloadInfo(storagePath, options = {}) {
  const { signal } = options;
  const response = await fetch(
    `/api/storage/download/url?path=${encodeURIComponent(storagePath)}`,
    {
      credentials: "same-origin",
      method: "GET",
      signal,
    }
  );

  if (response.status === 401) {
    handleUnauthorized();
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error ?? "ダウンロード URL の取得に失敗しました");
  }
  return data;
}

/** レスポンス body を読み込みつつ進捗を通知 */
async function readBlobWithProgress(response, onProgress) {
  const headerTotal = Number(response.headers.get("Content-Length"));
  const total = Number.isFinite(headerTotal) && headerTotal > 0 ? headerTotal : null;

  if (!response.body || typeof onProgress !== "function") {
    const blob = await response.blob();
    onProgress?.({ loaded: blob.size, total: blob.size, percent: 100 });
    return blob;
  }

  const reader = response.body.getReader();
  const chunks = [];
  let loaded = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    loaded += value.byteLength;
    const percent =
      total != null ? Math.min(100, Math.round((loaded / total) * 100)) : null;
    onProgress({ loaded, total, percent });
  }

  const blob = new Blob(chunks);
  onProgress({ loaded: blob.size, total: total ?? blob.size, percent: 100 });
  return blob;
}

/** 認証付きでファイル Blob を取得（presigned 優先） */
export async function fetchDownloadBlob(storagePath, options = {}) {
  const { signal, onProgress } = options;
  const info = await fetchDownloadInfo(storagePath, { signal });

  if (info.mode === "direct" && info.url && !onProgress) {
    const response = await fetch(info.url, { method: "GET", signal });
    if (!response.ok) {
      throw new Error("ダウンロードに失敗しました");
    }
    return response.blob();
  }

  if (info.mode === "direct" && info.url) {
    const response = await fetch(info.url, { method: "GET", signal });
    if (!response.ok) {
      throw new Error("ダウンロードに失敗しました");
    }
    return readBlobWithProgress(response, onProgress);
  }

  const response = await fetch(
    `/api/storage/download?path=${encodeURIComponent(storagePath)}`,
    {
      credentials: "same-origin",
      method: "GET",
      signal,
    }
  );

  if (response.status === 401) {
    handleUnauthorized();
  }

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error ?? "ダウンロードに失敗しました");
  }

  return readBlobWithProgress(response, onProgress);
}

/**
 * XHR PUT（upload.onprogress で転送中の進捗を取得）
 * @param {(loaded: number, total: number) => void} [options.onProgress]
 */
function xhrPut(url, body, options = {}) {
  const { onProgress, withCredentials = false, parseJson = false } = options;

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", url);
    if (withCredentials) {
      xhr.withCredentials = true;
    }

    xhr.upload.addEventListener("progress", (event) => {
      if (!onProgress) return;
      onProgress(event.loaded, event.lengthComputable ? event.total : 0);
    });

    xhr.addEventListener("load", () => {
      if (xhr.status === 401 && withCredentials) {
        handleUnauthorized();
        return;
      }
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

/** presigned URL へ PUT */
export async function putToPresignedUrl(url, body, options = {}) {
  return xhrPut(url, body, { onProgress: options.onProgress });
}

/** JSON API リクエスト */
export async function apiRequest(path, options = {}) {
  const response = await fetch(`/api/storage/${path}`, {
    credentials: "same-origin",
    ...options,
    headers: {
      ...(options.body instanceof ArrayBuffer ? {} : { "Content-Type": "application/json" }),
      ...(options.headers ?? {}),
    },
  });

  if (response.status === 401) {
    handleUnauthorized();
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error ?? "リクエストに失敗しました");
  }
  return data;
}

/** バイナリアップロード（Worker プロキシ・フォールバック） */
export async function apiUpload(path, body, params = {}, options = {}) {
  const query = new URLSearchParams(params).toString();
  const url = `/api/storage/${path}${query ? `?${query}` : ""}`;
  return xhrPut(url, body, {
    onProgress: options.onProgress,
    withCredentials: true,
    parseJson: true,
  });
}

/** ファイル・フォルダを移動 */
export async function moveStorageItems(items, destPath) {
  return apiRequest("move", {
    method: "POST",
    body: JSON.stringify({ items, destPath }),
  });
}

/** ファイルを同じフォルダ内に複製 */
export async function duplicateStorageFile(path) {
  return apiRequest("duplicate", {
    method: "POST",
    body: JSON.stringify({ path }),
  });
}

/** 共有リンクを作成 */
export async function createShareLink(paths, maxDownloads = 10) {
  return apiRequest("share/create", {
    method: "POST",
    body: JSON.stringify({
      paths,
      max_downloads: maxDownloads,
    }),
  });
}

/** フォルダショートカットリンクを作成 */
export async function createShortcutLink(storagePath, label) {
  return apiRequest("shortcut/create", {
    method: "POST",
    body: JSON.stringify({
      storage_path: storagePath,
      label,
    }),
  });
}

/** 外部共有フォルダを作成 */
export async function createExternalShare({ path, name, quota_bytes, label }) {
  return apiRequest("external-share/create", {
    method: "POST",
    body: JSON.stringify({
      path,
      name,
      quota_bytes,
      label,
    }),
  });
}

/** 自分の外部共有一覧 */
export async function listMyExternalShares(pathPrefix = "") {
  const query = pathPrefix
    ? `?path=${encodeURIComponent(pathPrefix)}`
    : "";
  return apiRequest(`external-share/mine${query}`);
}

/** 外部共有の割り当て容量を変更 */
export async function patchExternalShareQuota(id, quota_bytes) {
  return apiRequest("external-share/quota", {
    method: "PATCH",
    body: JSON.stringify({ id, quota_bytes }),
  });
}

/** 外部共有を無効化 */
export async function revokeExternalShare(id) {
  return apiRequest("external-share/revoke", {
    method: "POST",
    body: JSON.stringify({ id }),
  });
}
