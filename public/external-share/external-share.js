/**
 * 外部共有フォルダ公開ページ（ログイン不要）
 */

const MULTIPART_THRESHOLD = 30 * 1024 * 1024;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatBytes(bytes) {
  const value = Number(bytes);
  if (!Number.isFinite(value) || value < 0) return "—";
  if (value < 1024) return `${value} B`;
  if (value < 1024 ** 2) return `${(value / 1024).toFixed(1)} KB`;
  if (value < 1024 ** 3) return `${(value / 1024 ** 2).toFixed(1)} MB`;
  return `${(value / 1024 ** 3).toFixed(2)} GB`;
}

function getToken() {
  return new URL(window.location.href).searchParams.get("t")?.trim() ?? "";
}

function setVisible(id, visible) {
  const el = document.getElementById(id);
  if (el) el.hidden = !visible;
}

async function apiJson(path, options = {}) {
  const response = await fetch(`/api/storage/${path}`, options);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error ?? "リクエストに失敗しました");
  }
  return data;
}

async function xhrPut(url, body, onProgress) {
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
        reject(new Error(`アップロードに失敗しました (${xhr.status})`));
        return;
      }
      resolve({ etag: xhr.getResponseHeader("ETag") });
    });
    xhr.addEventListener("error", () => reject(new Error("アップロードに失敗しました")));
    xhr.send(body);
  });
}

function tokenQuery(token) {
  return `token=${encodeURIComponent(token)}`;
}

async function uploadOneFile(token, file, onProgress) {
  const init = await apiJson("external-share/upload/init", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      token,
      filename: file.name,
      size: file.size,
    }),
  });

  const tq = tokenQuery(token);
  const sessionId = init.sessionId;

  if (init.mode === "simple") {
    if (init.directUpload) {
      const { url } = await apiJson(
        `external-share/upload/url?${tq}&sessionId=${encodeURIComponent(sessionId)}`
      );
      await xhrPut(url, file, (loaded, total) => {
        const percent = total > 0 ? Math.round((loaded / total) * 100) : 0;
        onProgress?.(percent, file.name);
      });
    } else {
      await xhrPut(
        `/api/storage/external-share/upload/simple?${tq}&sessionId=${encodeURIComponent(sessionId)}`,
        file,
        (loaded, total) => {
          const percent = total > 0 ? Math.round((loaded / total) * 100) : 0;
          onProgress?.(percent, file.name);
        }
      );
    }
    await apiJson(`external-share/upload/complete?${tq}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    });
    return;
  }

  const { partSize, totalParts, parallel, directUpload } = init;
  const uploadedParts = [];
  const queue = Array.from({ length: totalParts }, (_, i) => i + 1);

  async function uploadPart(partNumber) {
    const start = (partNumber - 1) * partSize;
    const end = Math.min(start + partSize, file.size);
    const chunk = file.slice(start, end);
    if (directUpload) {
      const { url } = await apiJson(
        `external-share/upload/part-url?${tq}&sessionId=${encodeURIComponent(sessionId)}&partNumber=${partNumber}`
      );
      const { etag } = await xhrPut(url, chunk);
      if (!etag) throw new Error(`パート ${partNumber} の ETag が取得できませんでした`);
      uploadedParts.push({ partNumber, etag });
    } else {
      const part = await xhrPut(
        `/api/storage/external-share/upload/part?${tq}&sessionId=${encodeURIComponent(sessionId)}&partNumber=${partNumber}`,
        chunk
      );
      uploadedParts.push(part.partNumber ? part : { partNumber, etag: part.etag });
    }
    const done = uploadedParts.length;
    onProgress?.(Math.round((done / totalParts) * 100), file.name);
  }

  const workers = Array.from({ length: Math.min(parallel, totalParts) }, async () => {
    while (queue.length > 0) {
      const partNumber = queue.shift();
      if (partNumber === undefined) break;
      await uploadPart(partNumber);
    }
  });
  await Promise.all(workers);
  uploadedParts.sort((a, b) => a.partNumber - b.partNumber);

  await apiJson(`external-share/upload/complete?${tq}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId, parts: uploadedParts }),
  });
}

function renderQuota(info) {
  const bar = document.getElementById("ext-share-quota-bar");
  const label = document.getElementById("ext-share-quota-label");
  const pct =
    info.quota_bytes > 0
      ? Math.min(100, Math.round((info.used_bytes / info.quota_bytes) * 100))
      : 0;
  if (bar) bar.style.width = `${pct}%`;
  if (label) {
    label.textContent = `使用量 ${formatBytes(info.used_bytes)} / ${formatBytes(info.quota_bytes)}（残り ${formatBytes(info.available_bytes)}）`;
  }
}

function renderFileList(token, items) {
  const list = document.getElementById("ext-share-file-list");
  if (!list) return;
  if (!items.length) {
    list.innerHTML = `<li class="share-file-item"><span class="share-file-name">ファイルはありません</span></li>`;
    return;
  }
  list.innerHTML = items
    .map(
      (item) => `
    <li class="share-file-item">
      <div class="share-file-main">
        <span class="share-file-name">${escapeHtml(item.name)}</span>
        <span class="share-file-size">${escapeHtml(formatBytes(item.sizeBytes))}</span>
      </div>
      <a class="share-btn share-btn--small" href="/api/storage/external-share/download?token=${encodeURIComponent(token)}&file=${encodeURIComponent(item.name)}">ダウンロード</a>
    </li>`
    )
    .join("");
}

async function refreshPage(token) {
  const info = await apiJson(`external-share/info?${tokenQuery(token)}`);
  const list = await apiJson(`external-share/list?${tokenQuery(token)}&limit=200`);
  const title = info.label || info.storage_path.split("/").pop() || "共有フォルダ";
  const meta = document.getElementById("ext-share-meta");
  if (meta) meta.textContent = title;
  renderQuota(info);
  renderFileList(token, list.items ?? []);
  return info;
}

async function handleFiles(token, files) {
  const statusEl = document.getElementById("ext-share-upload-status");
  const fileList = [...files];
  if (fileList.length === 0) return;

  for (const file of fileList) {
    if (statusEl) {
      statusEl.hidden = false;
      statusEl.textContent = `${file.name} をアップロード中…`;
    }
    try {
      if (file.size > MULTIPART_THRESHOLD) {
        await uploadOneFile(token, file, (percent, name) => {
          if (statusEl) statusEl.textContent = `${name} ${percent}%`;
        });
      } else {
        await uploadOneFile(token, file, (percent, name) => {
          if (statusEl) statusEl.textContent = `${name} ${percent}%`;
        });
      }
    } catch (err) {
      if (statusEl) statusEl.textContent = err.message ?? "アップロードに失敗しました";
      throw err;
    }
  }

  if (statusEl) statusEl.textContent = "アップロードが完了しました";
  await refreshPage(token);
  window.setTimeout(() => {
    if (statusEl) statusEl.hidden = true;
  }, 2500);
}

async function main() {
  const token = getToken();
  if (!token) {
    setVisible("ext-share-loading", false);
    setVisible("ext-share-error", true);
    const errText = document.getElementById("ext-share-error-text");
    if (errText) errText.textContent = "共有リンク（?t=）が指定されていません";
    return;
  }

  try {
    await refreshPage(token);
    setVisible("ext-share-loading", false);
    setVisible("ext-share-content", true);
  } catch (err) {
    setVisible("ext-share-loading", false);
    setVisible("ext-share-error", true);
    const errText = document.getElementById("ext-share-error-text");
    if (errText) errText.textContent = err.message ?? "読み込みに失敗しました";
    return;
  }

  const drop = document.getElementById("ext-share-drop");
  const input = document.getElementById("ext-share-file-input");

  drop?.addEventListener("dragover", (e) => {
    e.preventDefault();
    drop.classList.add("is-dragover");
  });
  drop?.addEventListener("dragleave", () => drop.classList.remove("is-dragover"));
  drop?.addEventListener("drop", (e) => {
    e.preventDefault();
    drop.classList.remove("is-dragover");
    handleFiles(token, e.dataTransfer?.files ?? []).catch((err) => {
      const statusEl = document.getElementById("ext-share-upload-status");
      if (statusEl) statusEl.textContent = err.message ?? "アップロードに失敗しました";
    });
  });

  input?.addEventListener("change", () => {
    handleFiles(token, input.files ?? []).catch((err) => {
      const statusEl = document.getElementById("ext-share-upload-status");
      if (statusEl) statusEl.textContent = err.message ?? "アップロードに失敗しました";
    });
    input.value = "";
  });
}

main();