/**
 * 外部共有フォルダ公開ページ（ログイン不要）
 */

import { createUploadProgress } from "./upload-progress.js";
import { uploadExternalShareFiles } from "./upload.js";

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

function tokenQuery(token) {
  return `token=${encodeURIComponent(token)}`;
}

function renderQuota(info) {
  const bar = document.getElementById("ext-share-quota-bar");
  const label = document.getElementById("ext-share-quota-label");
  const pct =
    info.quota_bytes > 0
      ? Math.min(100, Math.round((info.used_bytes / info.quota_bytes) * 100))
      : 0;
  if (bar) bar.style.width = `${pct}%`;
  const quotaEl = document.getElementById("ext-share-quota");
  if (quotaEl) quotaEl.setAttribute("aria-valuenow", String(pct));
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
    <li class="share-file-item ext-share-file-item">
      <button
        type="button"
        class="ext-share-delete-btn"
        data-delete-file="${escapeHtml(item.name)}"
        aria-label="${escapeHtml(item.name)} を完全削除"
        title="完全削除"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
          <path d="M4 7h16M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2m2 0v12a2 2 0 01-2 2H8a2 2 0 01-2-2V7h12z" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M10 11v6M14 11v6" stroke-linecap="round"/>
        </svg>
      </button>
      <div class="share-file-row">
        <div class="share-file-info">
          <span class="share-file-name">${escapeHtml(item.name)}</span>
          <span class="share-file-size">${escapeHtml(formatBytes(item.sizeBytes))}</span>
        </div>
        <a class="share-download-btn" href="/api/storage/external-share/download?token=${encodeURIComponent(token)}&file=${encodeURIComponent(item.name)}">ダウンロード</a>
      </div>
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

async function handleFiles(token, fileList, uploadProgress) {
  const files = [...fileList].filter((f) => f && f.size >= 0);
  if (files.length === 0) return;

  uploadProgress.start(files);

  let hadError = false;
  await uploadExternalShareFiles(token, files, {
    onBatchStart: (batch) => uploadProgress.setBatch(batch),
    onFileStart: (file, init) => uploadProgress.fileStarted(file, init),
    onFileProgress: (file, detail) => uploadProgress.fileProgress(file, detail),
    onFileComplete: (file, outcome) => {
      uploadProgress.fileComplete(file, outcome);
      if (!outcome.ok) hadError = true;
    },
  });

  uploadProgress.finish();
  await refreshPage(token);

  if (hadError) {
    throw new Error("一部のファイルのアップロードに失敗しました。「詳細を表示」で確認してください。");
  }
}

function wireUploadUi(token, uploadProgress) {
  const drop = document.getElementById("ext-share-drop");
  const input = document.getElementById("ext-share-file-input");
  const pickBtn = document.getElementById("ext-share-pick-btn");

  const onFiles = (files) => {
    handleFiles(token, files, uploadProgress).catch((err) => {
      window.alert(err.message ?? "アップロードに失敗しました");
    });
  };

  pickBtn?.addEventListener("click", () => input?.click());
  drop?.addEventListener("click", (e) => {
    if (e.target === pickBtn || pickBtn?.contains(e.target)) return;
    if (e.target.closest("a")) return;
    input?.click();
  });
  drop?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      input?.click();
    }
  });

  drop?.addEventListener("dragover", (e) => {
    e.preventDefault();
    drop.classList.add("is-dragover");
  });
  drop?.addEventListener("dragleave", (e) => {
    if (e.relatedTarget && drop.contains(e.relatedTarget)) return;
    drop.classList.remove("is-dragover");
  });
  drop?.addEventListener("drop", (e) => {
    e.preventDefault();
    drop.classList.remove("is-dragover");
    onFiles(e.dataTransfer?.files ?? []);
  });

  input?.addEventListener("change", () => {
    onFiles(input.files ?? []);
    input.value = "";
  });

  window.addEventListener("dragover", (e) => e.preventDefault());
  window.addEventListener("drop", (e) => {
    if (!drop?.contains(e.target)) {
      e.preventDefault();
    }
  });
}

async function main() {
  const token = getToken();
  const uploadProgress = createUploadProgress();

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

  wireUploadUi(token, uploadProgress);
  wireFileListDelete(token);
}

async function deleteExternalShareFile(token, filename) {
  const label = filename.length > 80 ? `${filename.slice(0, 77)}…` : filename;
  if (
    !window.confirm(
      `「${label}」を完全に削除しますか？\nごみ箱に移動せず、元に戻せません。`
    )
  ) {
    return;
  }

  await apiJson("external-share/delete", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token, file: filename }),
  });
  await refreshPage(token);
}

function wireFileListDelete(token) {
  const list = document.getElementById("ext-share-file-list");
  if (!list) return;

  list.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-delete-file]");
    if (!btn || btn.disabled) return;
    e.preventDefault();
    e.stopPropagation();
    const filename = btn.getAttribute("data-delete-file") ?? "";
    if (!filename) return;
    btn.disabled = true;
    deleteExternalShareFile(token, filename)
      .catch((err) => {
        window.alert(err.message ?? "削除に失敗しました");
      })
      .finally(() => {
        btn.disabled = false;
      });
  });
}

main();