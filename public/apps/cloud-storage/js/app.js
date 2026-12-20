/**
 * クラウドストレージ エクスプローラー
 */

import {
  apiRequest,
  createExternalShare,
  createShareLink,
  createShortcutLink,
  fetchDownloadBlob,
  listMyExternalShares,
  duplicateStorageFile,
  moveStorageItems,
  patchExternalShareQuota,
  revokeExternalShare,
} from "./api.js";
import { redirectToLogin } from "./auth-redirect.js";
import { resolvePreviewBlob } from "./preview-cache.js";
import {
  clearSessionPreviewCache,
  getSessionPreviewBlob,
  getSessionPreviewObjectUrl,
} from "./preview-session-cache.js";
import { uploadFiles } from "./upload.js";
import { collectFilesFromDataTransfer, isFolderUpload } from "./folder-upload.js";
import {
  collectMediaFilesFromClipboard,
  shouldIgnorePasteTarget,
} from "./clipboard-paste.js";
import { loadViewModeForPath, saveViewModeForPath, hasViewModeForPath } from "./view-mode.js";
import { clearInactiveFileListRoot } from "./list-dom.js";
import { ICON_THUMB_MAX_EDGE, THUMB_MAX_EDGE } from "./media-thumb.js";
import { createUploadProgress } from "./upload-progress.js";
import { createDeleteProgress } from "./delete-progress.js";
import { createDownloadProgress } from "./download-progress.js";
import {
  classifyFile,
  getFileExtension,
  getSameCategoryPreviewItems,
  isExcalidrawFilename,
  isOfficePreviewableFilename,
  isPreviewableFile,
  needsLargePreviewWarning,
  PREVIEW_LARGE_WARNING_BYTES,
  renderFileTypeIcon,
} from "./file-icons.js";
import { downloadItems, downloadSingleFile } from "./download-zip.js";
import { scheduleFolderThumbnails } from "./folder-thumbnails.js";
import { scheduleFileThumbnails } from "./file-thumbnails.js";
import { resetThumbnailLoads } from "./thumbnail-session.js";
import { sortStorageListItems } from "./list-sort.js";
import { mountModel3dPreview, unmountModel3dPreview, ensureModelBlobType } from "./preview-model3d.js";
import {
  mountExcalidrawPreview,
  unmountExcalidrawPreview,
} from "./preview-excalidraw.js";
import {
  clearOfficePreview,
  fetchOfficePreviewInfo,
  openOfficeInBrowserTab,
  openOfficeInDesktopApp,
  openOfficeInDesktopAppByPath,
  renderOfficePreview,
} from "./preview-office.js";
import { initAgentTokensDialog } from "./agent-tokens.js";
import { attachStorageReference, initRunaPanel } from "/js/runa-panel.js";
import {
  clearWebsiteEditorRunaContext,
  hideWebsiteEditorRuna,
  initWebsiteEditorRuna,
  setWebsiteEditorRunaContext,
  setWebsiteEditorRunaFileSyncHandler,
  toggleWebsiteEditorRuna,
} from "./website-editor-runa.js";
import {
  deleteWebSitePaths,
  expandWebSitePathsToFiles,
  fetchWebSiteFileContent,
  isEditableWebSiteFilePath,
  listWebSiteFiles,
  renameWebSitePath,
  saveWebSiteFileContent,
  uploadWebSiteFiles,
} from "./web-site-file-ops.js";
import {
  applyChromeIcons,
  decorateBreadcrumb,
  initExplorerShell,
  setNavButtons,
  syncCmdbarMode,
  syncExplorerMenuState,
  treeExpandedPaths,
  bindDetailsPaneActions,
  updateDetailsPane,
  updateStatusBar,
} from "./explorer-shell.js";
import {
  hideExplorerContextMenu,
  openExplorerContextMenu,
} from "./explorer-context-menu.js";
import { iconHtml } from "./hub-icon.js";

let roots = [];
let currentPath = "";
let selectedItems = new Set();
let listItems = [];
let contextMenuItem = null;
let previewPath = null;
let previewQueue = [];
let previewIndex = -1;
let previewLoadToken = 0;
let currentOfficePreviewInfo = null;
let selectionAnchorIndex = -1;
let suppressRowClick = false;

const MARQUEE_DRAG_THRESHOLD = 4;
const LIST_PAGE_SIZE = 40;
const SORT_STORAGE_KEY = "cs-sort";
const PARALLEL_DELETE = 8;
const STORAGE_MOVE_MIME = "application/x-sciencehub-storage-move";
let activeDragMoveItems = null;

let listLoadGeneration = 0;
/** 現在のフォルダを CSV マニフェストで読み込み済みなら true（ソートは API 再取得なし） */
let directoryManifestLoaded = false;
/** @type {string | null} 初回ロード時に ?file= で強調表示するパス */
let pendingDeepLinkFile = null;
let sortField = "name";
let sortOrder = "asc";

let searchActive = false;
let searchQuery = "";
let searchScope = "folder";
let searchUpdatedFrom = "";
let searchUpdatedTo = "";
let searchStatusText = "";
let trashView = false;
let trashQuota = { totalBytes: 0, quotaBytes: 50 * 1024 ** 3 };
let webSitesView = false;
let webPublishAccess = false;
/** @type {string | null} */
let currentWebSiteId = null;
let webSiteDir = "";
/** @type {string | null} */
let editingWebSitePath = null;
/** @type {Array<{ id: string; title: string; path_slug: string; used_bytes: number; max_bytes: number; public_url: string; has_index: boolean; updated_at: number }>} */
let webSitesCache = [];
const WEB_PUBLISH_API = "/api/website-publish";
let viewMode = "list";
let detailsPaneOpen = true;
/** @type {string[]} */
let pathHistory = [];
let pathHistoryIndex = -1;
let skipPathHistoryPush = false;
/** @type {Map<string, { token?: string }>} */
const externalShareByFolderPath = new Map();
/** @type {{ mode: "cut" | "copy"; items: Array<{ path: string; type: string }> } | null} */
let storageClipboard = null;
/** @type {{ items: Array<{ path: string; type: "file" | "folder" }> } | null} */
let pendingMovePick = null;
/** @type {Map<string, Array<{ path: string; name: string }>>} */
const treeFolderCache = new Map();

const SEARCH_SCOPE_LABELS = {
  folder: "このフォルダ内",
  subtree: "サブフォルダを含む",
  root: "ルート全体",
};

const uploadProgress = createUploadProgress();
const deleteProgress = createDeleteProgress();
const downloadProgress = createDownloadProgress();

/** ストレージ上の1ファイルをダウンロード（行ごとの進捗表示付き） */
async function runStorageDownload(storagePath, filename, sizeBytes) {
  const hooks = downloadProgress.hooks();
  try {
    await downloadSingleFile(storagePath, filename, {
      ...hooks,
      sizeBytes,
    });
  } catch (err) {
    if (err instanceof Error) throw err;
    throw new Error("ダウンロードに失敗しました");
  }
}

const MOBILE_MEDIA = "(max-width: 768px)";
const DETAILS_OVERLAY_MEDIA = "(max-width: 1200px)";
const NARROW_SEARCH_MEDIA = "(max-width: 560px)";

/** @type {{ used_bytes: number; quota_bytes: number }} */
let lastQuotaSnapshot = { used_bytes: 0, quota_bytes: 0 };

function isMobileLayout() {
  return window.matchMedia(MOBILE_MEDIA).matches;
}

function usesDetailsOverlay() {
  return window.matchMedia(DETAILS_OVERLAY_MEDIA).matches;
}

function setDetailsPaneOpen(open) {
  detailsPaneOpen = open;
  syncDetailsPaneChrome();
}

function syncDetailsPaneChrome() {
  const pane = document.getElementById("cs-details");
  const backdrop = document.getElementById("cs-details-backdrop");
  const toggle = document.getElementById("cs-details-toggle");
  if (!pane) return;

  const overlay = usesDetailsOverlay();
  pane.classList.toggle("is-overlay", overlay && detailsPaneOpen);

  if (detailsPaneOpen) {
    pane.hidden = false;
  } else {
    pane.hidden = true;
    if (!overlay) pane.classList.remove("is-overlay");
  }

  const showDetailsBackdrop = isMobileLayout() && detailsPaneOpen;
  if (backdrop) {
    backdrop.hidden = !showDetailsBackdrop;
    backdrop.setAttribute("aria-hidden", showDetailsBackdrop ? "false" : "true");
  }

  toggle?.classList.toggle("is-active", detailsPaneOpen);
  toggle?.setAttribute("aria-pressed", detailsPaneOpen ? "true" : "false");
}

function closeSidebarDrawer() {
  const sidebar = document.getElementById("cs-sidebar");
  const backdrop = document.getElementById("cs-drawer-backdrop");
  const toggle = document.getElementById("cs-sidebar-toggle");
  sidebar?.classList.remove("is-open");
  if (backdrop) {
    backdrop.hidden = true;
    backdrop.classList.remove("is-visible");
    backdrop.setAttribute("aria-hidden", "true");
  }
  toggle?.setAttribute("aria-expanded", "false");
}

function openSidebarDrawer() {
  if (!isMobileLayout()) return;
  const sidebar = document.getElementById("cs-sidebar");
  const backdrop = document.getElementById("cs-drawer-backdrop");
  const toggle = document.getElementById("cs-sidebar-toggle");
  sidebar?.classList.add("is-open");
  if (backdrop) {
    backdrop.hidden = false;
    backdrop.classList.add("is-visible");
    backdrop.setAttribute("aria-hidden", "false");
  }
  toggle?.setAttribute("aria-expanded", "true");
}

function toggleSidebarDrawer() {
  const sidebar = document.getElementById("cs-sidebar");
  if (sidebar?.classList.contains("is-open")) closeSidebarDrawer();
  else openSidebarDrawer();
}

function closeToolbarMenu() {
  const menu = document.getElementById("cs-toolbar-menu");
  const more = document.getElementById("cs-toolbar-more");
  const backdrop = document.getElementById("cs-toolbar-menu-backdrop");
  const overflow = document.getElementById("cs-toolbar-overflow");
  if (menu) menu.hidden = true;
  more?.setAttribute("aria-expanded", "false");
  overflow?.classList.remove("is-open");
  if (backdrop) {
    backdrop.hidden = true;
    backdrop.setAttribute("aria-hidden", "true");
  }
}

function openToolbarMenu() {
  if (!isMobileLayout()) return;
  const menu = document.getElementById("cs-toolbar-menu");
  const more = document.getElementById("cs-toolbar-more");
  const backdrop = document.getElementById("cs-toolbar-menu-backdrop");
  const overflow = document.getElementById("cs-toolbar-overflow");
  if (!menu || !more) return;
  menu.hidden = false;
  more.setAttribute("aria-expanded", "true");
  overflow?.classList.add("is-open");
  if (backdrop) {
    backdrop.hidden = false;
    backdrop.setAttribute("aria-hidden", "false");
  }
}

function toggleToolbarMenu() {
  const menu = document.getElementById("cs-toolbar-menu");
  if (!menu) return;
  if (menu.hidden) openToolbarMenu();
  else closeToolbarMenu();
}

function bindMobileShellControls() {
  document.getElementById("cs-sidebar-toggle")?.addEventListener("click", toggleSidebarDrawer);
  document.getElementById("cs-drawer-backdrop")?.addEventListener("click", closeSidebarDrawer);
  document.getElementById("cs-details-backdrop")?.addEventListener("click", () => setDetailsPaneOpen(false));
  document.getElementById("cs-toolbar-menu-backdrop")?.addEventListener("click", closeToolbarMenu);

  const searchbox = document.querySelector(".cs-searchbox");
  const quickSearch = document.getElementById("cs-search-quick");
  searchbox?.addEventListener("click", () => {
    if (!window.matchMedia(NARROW_SEARCH_MEDIA).matches) return;
    searchbox.classList.add("is-open");
    quickSearch?.focus();
  });
  document.addEventListener("click", (e) => {
    if (!searchbox?.classList.contains("is-open")) return;
    if (searchbox.contains(e.target)) return;
    searchbox.classList.remove("is-open");
  });
  quickSearch?.addEventListener("blur", () => {
    if (!window.matchMedia(NARROW_SEARCH_MEDIA).matches) return;
    if (quickSearch.value.trim()) return;
    searchbox?.classList.remove("is-open");
  });
  document.getElementById("cs-toolbar-more")?.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleToolbarMenu();
  });

  document.addEventListener("click", (e) => {
    if (!isMobileLayout()) return;
    const menu = document.getElementById("cs-toolbar-menu");
    const overflow = document.getElementById("cs-toolbar-overflow");
    if (!menu || menu.hidden) return;
    if (overflow?.contains(e.target)) return;
    closeToolbarMenu();
  });

  document.getElementById("cs-toolbar-menu")?.addEventListener("click", (e) => {
    if (e.target.closest(".cs-btn")) {
      closeToolbarMenu();
    }
  });

  document.getElementById("cs-sort-field")?.addEventListener("change", () => {
    if (isMobileLayout()) closeToolbarMenu();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    closeSidebarDrawer();
    closeToolbarMenu();
  });

  window.matchMedia(MOBILE_MEDIA).addEventListener("change", () => {
    closeSidebarDrawer();
    closeToolbarMenu();
    syncDetailsPaneChrome();
  });
  window.matchMedia(DETAILS_OVERLAY_MEDIA).addEventListener("change", () => {
    syncDetailsPaneChrome();
  });
  window.matchMedia(MOBILE_MEDIA).addEventListener("change", () => {
    syncListTableGridColumns();
  });
}

function resolveViewModeForPath(path) {
  if (hasViewModeForPath(path)) {
    return loadViewModeForPath(path);
  }
  if (isMobileLayout()) {
    return "icons";
  }
  return "list";
}

function isAlternateView() {
  return trashView || webSitesView;
}

function isWebSiteFileView() {
  return webSitesView && Boolean(currentWebSiteId);
}

function isWebSiteListView() {
  return webSitesView && !currentWebSiteId;
}

function shouldHideExplorerToolbar() {
  return trashView || isWebSiteListView();
}

function canUploadToCurrentView() {
  return Boolean(currentPath) && !trashView && !isWebSiteListView();
}

function isIconViewMode() {
  return viewMode === "icons" && !isAlternateView();
}

function syncViewModeForCurrentPath() {
  if (isAlternateView()) {
    viewMode = "list";
  } else if (currentPath) {
    viewMode = resolveViewModeForPath(currentPath);
  } else {
    viewMode = "list";
  }
  updateViewModeUi();
}

function updateViewModeUi() {
  const table = document.getElementById("cs-files-table");
  const grid = document.getElementById("cs-icon-grid");
  const viewModeBar = document.getElementById("cs-view-mode");
  const icons = isIconViewMode();

  if (table) table.hidden = icons;
  if (grid) grid.hidden = !icons;
  if (viewModeBar) viewModeBar.hidden = isAlternateView();

  document.querySelectorAll("#cs-view-mode button[data-view-mode]").forEach((btn) => {
    const active = btn.dataset.viewMode === viewMode;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
  syncExplorerMenuState({ sortField, sortOrder, viewMode });
  syncExplorerChrome();
}

function handleViewModeChange(mode) {
  if (isAlternateView() || !currentPath || mode === viewMode) return;
  if (mode !== "list" && mode !== "icons") return;

  viewMode = mode;
  saveViewModeForPath(currentPath, mode);
  updateViewModeUi();

  if (listItems.length === 0) {
    setFileListEmpty();
    return;
  }
  renderFileList();
}

function bindViewModeControls() {
  document.querySelectorAll("#cs-view-mode button[data-view-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      handleViewModeChange(btn.dataset.viewMode ?? "list");
    });
  });
}

function getRootPath(path) {
  const parts = path.split("/").filter(Boolean);
  if (parts.length < 2) return path;
  return `${parts[0]}/${parts[1]}`;
}

function updateToolbarForView() {
  const explorerIds = [
    "cs-upload-btn",
    "cs-upload-folder-btn",
    "cs-mkdir-btn",
    "cs-download-btn",
    "cs-shortcut-btn",
    "cs-external-share-btn",
    "cs-rename-btn",
    "cs-delete-btn",
    "cs-sort-field",
    "cs-sort-order",
  ];
  const trashIds = [
    "cs-trash-back-btn",
    "cs-trash-restore-btn",
    "cs-trash-purge-btn",
    "cs-trash-empty-btn",
  ];
  const webSiteIds = [
    "cs-websites-back-btn",
    "cs-websites-open-app-btn",
    "cs-websites-open-url-btn",
  ];

  const hideExplorer = shouldHideExplorerToolbar();
  for (const id of explorerIds) {
    const el = document.getElementById(id);
    if (el) el.hidden = hideExplorer;
  }

  const searchPanel = document.getElementById("cs-search-panel");
  if (searchPanel && hideExplorer) searchPanel.hidden = true;

  if (isWebSiteFileView()) {
    for (const id of [
      "cs-upload-btn",
      "cs-upload-folder-btn",
      "cs-download-btn",
      "cs-rename-btn",
      "cs-delete-btn",
    ]) {
      const el = document.getElementById(id);
      if (el) el.hidden = false;
    }
  }
  for (const id of trashIds) {
    const el = document.getElementById(id);
    if (el) el.hidden = !trashView;
  }
  for (const id of webSiteIds) {
    const el = document.getElementById(id);
    if (el) el.hidden = !webSitesView;
  }

  const trashStatus = document.getElementById("cs-trash-status");
  if (trashStatus) trashStatus.hidden = !trashView;

  const openUrlBtn = document.getElementById("cs-websites-open-url-btn");
  if (openUrlBtn) {
    const site = currentWebSiteId ? getWebSiteById(currentWebSiteId) : null;
    openUrlBtn.hidden = !webSitesView || !site?.public_url;
  }

  const sortControls = document.querySelector(".cs-sort-controls");
  if (sortControls) sortControls.hidden = trashView || webSitesView;

  syncCmdbarMode({
    trashView,
    webSitesView,
    selectionCount: selectedItems.size,
  });
}

function enterTrashView(rootPath = null) {
  const target = rootPath ?? getRootPath(currentPath);
  if (!target) return;
  currentPath = target;
  trashView = true;
  webSitesView = false;
  currentWebSiteId = null;
  webSiteDir = "";
  searchActive = false;
  selectedItems.clear();
  selectionAnchorIndex = -1;
  updateSearchUi();
  updateToolbarForView();
  updateViewModeUi();
  renderRoots();
  refreshListing();
}

function exitTrashView() {
  trashView = false;
  selectedItems.clear();
  selectionAnchorIndex = -1;
  updateToolbarForView();
  updateViewModeUi();
  renderRoots();
  refreshListing();
}

async function checkWebPublishAccess() {
  try {
    const res = await fetch("/api/apps/website-publish/access", {
      credentials: "same-origin",
    });
    if (!res.ok) return false;
    const data = await res.json().catch(() => ({}));
    return Boolean(data.allowed);
  } catch {
    return false;
  }
}

async function webPublishApi(path, options = {}) {
  const headers = { ...(options.headers ?? {}) };
  if (options.body && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }
  const res = await fetch(`${WEB_PUBLISH_API}/${path}`, {
    credentials: "same-origin",
    ...options,
    headers,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error ?? "リクエストに失敗しました");
  }
  return data;
}

function getWebSiteById(siteId) {
  return webSitesCache.find((site) => site.id === siteId) ?? null;
}

function parseWspPath(path) {
  if (!path?.startsWith("wsp:")) return null;
  const rest = path.slice(4);
  const slash = rest.indexOf("/");
  if (slash < 0) return { siteId: rest, relPath: "" };
  return { siteId: rest.slice(0, slash), relPath: rest.slice(slash + 1) };
}

function joinWebSiteDir(base, segment) {
  if (!base) return segment;
  if (!segment) return base;
  return `${base}/${segment}`;
}

function buildWebSiteDirListing(files, currentDir) {
  const folders = new Set();
  const fileItems = [];
  const prefix = currentDir ? `${currentDir}/` : "";

  for (const file of files) {
    if (currentDir && !file.path.startsWith(prefix)) continue;
    const rest = currentDir ? file.path.slice(prefix.length) : file.path;
    if (!rest) continue;
    const slash = rest.indexOf("/");
    if (slash >= 0) {
      folders.add(rest.slice(0, slash));
    } else {
      fileItems.push({ ...file, name: rest });
    }
  }

  return {
    folders: [...folders].sort((a, b) => a.localeCompare(b, "ja")),
    files: fileItems.sort((a, b) => a.name.localeCompare(b.name, "ja")),
  };
}

function enterWebSitesView(rootPath = null) {
  const personalRoot = roots.find((root) => root.type === "user");
  const target = rootPath ?? personalRoot?.path ?? getRootPath(currentPath);
  if (!target || !webPublishAccess) return;
  currentPath = target;
  webSitesView = true;
  trashView = false;
  currentWebSiteId = null;
  webSiteDir = "";
  searchActive = false;
  selectedItems.clear();
  selectionAnchorIndex = -1;
  updateSearchUi();
  updateToolbarForView();
  updateViewModeUi();
  renderRoots();
  refreshListing();
}

function exitWebSitesView() {
  webSitesView = false;
  currentWebSiteId = null;
  webSiteDir = "";
  selectedItems.clear();
  selectionAnchorIndex = -1;
  updateToolbarForView();
  updateViewModeUi();
  renderRoots();
  refreshListing();
}

function handleWebSitesBack() {
  if (!webSitesView) return;
  if (currentWebSiteId) {
    if (webSiteDir) {
      const parts = webSiteDir.split("/").filter(Boolean);
      parts.pop();
      webSiteDir = parts.join("/");
      selectedItems.clear();
      selectionAnchorIndex = -1;
      refreshListing();
      return;
    }
    currentWebSiteId = null;
    webSiteDir = "";
    selectedItems.clear();
    selectionAnchorIndex = -1;
    updateToolbarForView();
    refreshListing();
    return;
  }
  exitWebSitesView();
}

function openWebSitePublicUrl() {
  const site = currentWebSiteId ? getWebSiteById(currentWebSiteId) : null;
  const url = site?.public_url;
  if (!url) {
    showToast("公開URLがありません", true);
    return;
  }
  const absolute = url.startsWith("http") ? url : `${window.location.origin}${url}`;
  window.open(absolute, "_blank", "noopener,noreferrer");
}

function openWebsitePublishApp() {
  const url = new URL("/apps/website-publish/", window.location.origin);
  if (currentWebSiteId) {
    url.searchParams.set("site", currentWebSiteId);
  }
  window.open(url.toString(), "_blank", "noopener,noreferrer");
}

function downloadWebSiteFile(siteId, filePath) {
  const url = `${WEB_PUBLISH_API}/sites/${encodeURIComponent(siteId)}/files/download?path=${encodeURIComponent(filePath)}`;
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filePath.split("/").pop() ?? "download";
  anchor.rel = "noopener";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

function getWebSiteRelPath(item) {
  if (item.webSiteFilePath) return item.webSiteFilePath;
  const parsed = parseWspPath(item.path);
  return parsed?.relPath ?? "";
}

function closeWebSiteTextEditor() {
  editingWebSitePath = null;
  clearWebsiteEditorRunaContext();
  hideWebsiteEditorRuna();
  document.getElementById("cs-website-edit-dialog")?.close();
}

function syncWebSiteEditorRunaContext(filePath) {
  if (!currentWebSiteId || !filePath) return;
  const contentEl = document.getElementById("cs-website-edit-content");
  setWebsiteEditorRunaContext({
    siteId: currentWebSiteId,
    path: filePath,
    name: filePath.split("/").pop() ?? filePath,
    webSiteDir: webSiteDir || null,
    getContent: () => contentEl?.value ?? "",
  });
}

function applyRunaUpdateToWebSiteEditor({ siteId, path, content }) {
  if (!currentWebSiteId || currentWebSiteId !== siteId) return;
  if (!editingWebSitePath || editingWebSitePath !== path) return;

  const contentEl = document.getElementById("cs-website-edit-content");
  if (!contentEl) return;
  if (contentEl.value === content) return;

  contentEl.value = content;
  showToast("Runa がファイルを更新しました");
}

/** 公開サイト内のテキストファイルをエディタで開く */
async function openWebSiteTextEditor(filePath) {
  if (!currentWebSiteId) return;
  showToast("ファイルを読み込み中…");
  try {
    const data = await fetchWebSiteFileContent(currentWebSiteId, filePath);
    editingWebSitePath = filePath;
    const pathLabel = document.getElementById("cs-website-edit-path");
    const contentEl = document.getElementById("cs-website-edit-content");
    const dialog = document.getElementById("cs-website-edit-dialog");
    if (!pathLabel || !contentEl || !dialog) return;
    pathLabel.textContent = filePath;
    contentEl.value = data.content ?? "";
    dialog.showModal();
    syncWebSiteEditorRunaContext(filePath);
  } catch (err) {
    showToast(err instanceof Error ? err.message : "読み込みに失敗しました", true);
  }
}

/** 公開サイト内のテキストファイルを保存 */
async function saveWebSiteTextEditor(event) {
  event.preventDefault();
  if (!currentWebSiteId || !editingWebSitePath) return;

  const contentEl = document.getElementById("cs-website-edit-content");
  const dialog = document.getElementById("cs-website-edit-dialog");
  if (!contentEl || !dialog) return;

  showToast("保存中…");
  try {
    await saveWebSiteFileContent(currentWebSiteId, editingWebSitePath, contentEl.value);
    closeWebSiteTextEditor();
    showToast("保存しました");
    await refreshListing();
  } catch (err) {
    showToast(err instanceof Error ? err.message : "保存に失敗しました", true);
  }
}

/** 公開サイト内のファイルをアップロード */
async function handleWebSiteUpload(files) {
  if (!currentWebSiteId || files.length === 0) return;

  const total = files.length;
  showToast(`${total} 件をアップロード中…`);
  try {
    await uploadWebSiteFiles(currentWebSiteId, files, webSiteDir);
    showToast(`${total} 件のアップロードが完了しました`);
    await refreshListing();
  } catch (err) {
    showToast(err instanceof Error ? err.message : "アップロードに失敗しました", true);
  }
}

/** 公開サイト内の項目を名称変更 */
async function renameWebSiteItem(item) {
  if (!currentWebSiteId) return;
  const relPath = getWebSiteRelPath(item);
  if (!relPath) return;

  const newName = prompt("新しい名前", item.name);
  if (!newName?.trim() || newName === item.name) return;

  try {
    await renameWebSitePath(
      currentWebSiteId,
      relPath,
      item.type === "folder" ? "folder" : "file",
      newName.trim()
    );
    selectedItems.clear();
    showToast("名前を変更しました");
    await refreshListing();
  } catch (err) {
    showToast(err instanceof Error ? err.message : "名称変更に失敗しました", true);
  }
}

/** 公開サイト内の選択項目を削除 */
async function deleteWebSiteSelection(storagePaths) {
  if (!currentWebSiteId || storagePaths.length === 0) return;

  const relPaths = storagePaths
    .map((path) => {
      const item = getItemByPath(path);
      if (item) return getWebSiteRelPath(item);
      return parseWspPath(path)?.relPath ?? "";
    })
    .filter(Boolean);

  if (relPaths.length === 0) return;

  try {
    const files = await listWebSiteFiles(currentWebSiteId);
    const toDelete = expandWebSitePathsToFiles(relPaths, files);
    if (toDelete.length === 0) return;
    if (!confirm(`${toDelete.length} 件を削除しますか？`)) return;

    await deleteWebSitePaths(currentWebSiteId, relPaths, files);
    for (const path of storagePaths) {
      selectedItems.delete(path);
    }
    showToast(`${toDelete.length} 件を削除しました`);
    await refreshListing();
  } catch (err) {
    showToast(err instanceof Error ? err.message : "削除に失敗しました", true);
  }
}

function updateTrashStatus() {
  const bar = document.getElementById("cs-trash-quota-bar");
  const label = document.getElementById("cs-trash-quota-label");
  const headerBar = document.getElementById("cs-quota-bar");
  const headerLabel = document.getElementById("cs-quota-label");
  const pct =
    trashQuota.quotaBytes > 0
      ? Math.min(100, (trashQuota.totalBytes / trashQuota.quotaBytes) * 100)
      : 0;
  const text = `${formatBytes(trashQuota.totalBytes)} / ${formatBytes(trashQuota.quotaBytes)}`;

  for (const el of [bar, headerBar]) {
    if (!el) continue;
    el.style.width = `${pct}%`;
    el.classList.toggle("is-warning", pct >= 80 && pct < 95);
    el.classList.toggle("is-danger", pct >= 95);
  }

  if (label) label.textContent = text;
  if (headerLabel) headerLabel.textContent = `ごみ箱 ${text}`;
}

function applyQuotaBar(bar, usedBytes, quotaBytes) {
  if (!bar) return;
  const pct = quotaBytes > 0 ? Math.min(100, (usedBytes / quotaBytes) * 100) : 0;
  bar.style.width = `${pct}%`;
  bar.classList.toggle("is-warning", pct >= 80 && pct < 95);
  bar.classList.toggle("is-danger", pct >= 95);
}

function canDragMove() {
  return !isAlternateView() && !searchActive;
}

function getParentLogicalPath(path) {
  const parts = path.split("/").filter(Boolean);
  if (parts.length <= 2) return parts.join("/");
  return parts.slice(0, -1).join("/");
}

function isInvalidMoveTarget(sourcePath, sourceType, destPath) {
  if (!sourcePath || !destPath) return true;
  if (sourcePath === destPath) return true;
  if (getParentLogicalPath(sourcePath) === destPath) return true;
  if (sourceType === "folder") {
    if (destPath === sourcePath || destPath.startsWith(`${sourcePath}/`)) return true;
  }
  return false;
}

function getDragMoveItems(item) {
  const items = selectedItems.has(item.path)
    ? getSelectedItems().filter((entry) => entry.type === "file" || entry.type === "folder")
    : [item];
  return filterRedundantMoveItems(items);
}

function filterRedundantMoveItems(items) {
  const folderPaths = items
    .filter((entry) => entry.type === "folder")
    .map((entry) => entry.path);

  return items.filter((entry) => {
    const enclosed = folderPaths.some(
      (folderPath) => folderPath !== entry.path && entry.path.startsWith(`${folderPath}/`)
    );
    return !enclosed;
  });
}

function readDragMoveItems(dataTransfer) {
  const raw = dataTransfer.getData(STORAGE_MOVE_MIME);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function clearDropTargetHighlight() {
  document
    .querySelectorAll(".is-drop-target")
    .forEach((el) => el.classList.remove("is-drop-target"));
}

function bindStorageDropTarget(el, destPath) {
  if (!el || el.dataset.dropBound === "1") return;
  el.dataset.dropBound = "1";

  el.addEventListener("dragenter", (e) => {
    if (!activeDragMoveItems?.length) return;
    e.preventDefault();
  });

  el.addEventListener("dragover", (e) => {
    if (!activeDragMoveItems?.length) return;
    const blocked = activeDragMoveItems.some((item) =>
      isInvalidMoveTarget(item.path, item.type, destPath)
    );
    if (blocked) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    clearDropTargetHighlight();
    el.classList.add("is-drop-target");
  });

  el.addEventListener("dragleave", (e) => {
    if (!el.contains(e.relatedTarget)) {
      el.classList.remove("is-drop-target");
    }
  });

  el.addEventListener("drop", async (e) => {
    const items = readDragMoveItems(e.dataTransfer) ?? activeDragMoveItems;
    if (!items?.length) return;
    e.preventDefault();
    e.stopPropagation();
    clearDropTargetHighlight();
    await handleStorageMoveDrop(items, destPath);
  });
}

async function handleStorageMoveDrop(items, destPath) {
  if (!canDragMove()) return;

  const movable = items.filter(
    (item) => !isInvalidMoveTarget(item.path, item.type, destPath)
  );
  if (!movable.length) return;

  try {
    const result = await moveStorageItems(
      movable.map((item) => ({ path: item.path, type: item.type })),
      destPath
    );
    const renamedCount = (result.moved ?? []).filter((entry) => entry.renamed).length;
    selectedItems.clear();
    selectionAnchorIndex = -1;
    if (renamedCount > 0) {
      showToast(
        `${result.moved.length} 件を移動しました（${renamedCount} 件は同名のため (1) 等を付与）`
      );
    } else {
      showToast(`${result.moved.length} 件を移動しました`);
    }
    await refreshListing();
  } catch (err) {
    showToast(err.message, true);
  }
}

function syncEntryDragState() {
  const draggable = canDragMove();
  document.querySelectorAll(".cs-file-entry").forEach((entry) => {
    const isSelected = selectedItems.has(entry.dataset.path);
    entry.draggable = draggable && isSelected;
    entry.classList.toggle("is-draggable", draggable && isSelected);
  });
}

function bindRowMoveDrag(row, item) {
  if (!item || row.dataset.moveDragBound === "1") return;
  row.dataset.moveDragBound = "1";

  row.addEventListener("dragstart", (e) => {
    if (!canDragMove() || !selectedItems.has(item.path)) {
      e.preventDefault();
      return;
    }

    const payload = getDragMoveItems(item).map((entry) => ({
      path: entry.path,
      type: entry.type,
    }));
    if (!payload.length) {
      e.preventDefault();
      return;
    }

    e.dataTransfer.setData(STORAGE_MOVE_MIME, JSON.stringify(payload));
    e.dataTransfer.effectAllowed = "move";
    activeDragMoveItems = payload;
    row.classList.add("is-dragging");
  });

  row.addEventListener("dragend", () => {
    row.classList.remove("is-dragging");
    activeDragMoveItems = null;
    clearDropTargetHighlight();
  });
}

function getItemByPath(path) {
  return listItems.find((i) => i.path === path);
}

function canPreviewFile(item) {
  return isPreviewableFile(item);
}

function applySelectionToUi() {
  document.querySelectorAll(".cs-file-entry").forEach((entry) => {
    const selected = selectedItems.has(entry.dataset.path);
    entry.classList.toggle("is-selected", selected);
    const cb = entry.querySelector(".cs-select");
    if (cb) cb.checked = selected;
  });
  syncEntryDragState();
  syncExplorerChrome();
}

function getItemIndex(path) {
  return listItems.findIndex((i) => i.path === path);
}

function selectRange(fromIndex, toIndex) {
  const start = Math.min(fromIndex, toIndex);
  const end = Math.max(fromIndex, toIndex);
  selectedItems.clear();
  for (let i = start; i <= end; i++) {
    const item = listItems[i];
    if (item) selectedItems.add(item.path);
  }
  applySelectionToUi();
}

function selectSingleItem(path) {
  selectedItems.clear();
  if (path) selectedItems.add(path);
  selectionAnchorIndex = path ? getItemIndex(path) : -1;
  applySelectionToUi();
}

/** ?file= ディープリンク: 該当ファイルを選択・スクロール・強調表示 */
function focusFileFromDeepLink(filePath) {
  const normalized = filePath.trim();
  if (!normalized) return;

  const item = getItemByPath(normalized);
  if (!item) {
    showToast("指定されたファイルが見つかりません", true);
    return;
  }

  selectSingleItem(normalized);

  let targetEntry = null;
  document.querySelectorAll(".cs-file-entry").forEach((entry) => {
    if (entry.dataset.path === normalized) targetEntry = entry;
  });

  if (targetEntry) {
    targetEntry.scrollIntoView({ block: "nearest", behavior: "smooth" });
    targetEntry.classList.add("is-deep-link-focus");
    window.setTimeout(() => {
      targetEntry?.classList.remove("is-deep-link-focus");
    }, 2600);
  }

  const url = new URL(location.href);
  if (url.searchParams.has("file")) {
    url.searchParams.delete("file");
    history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  }
}

/** チェックボックス用: 他の選択を維持したまま1件だけ切り替え */
function toggleItemSelection(path) {
  const index = getItemIndex(path);
  if (index < 0) return;

  if (selectedItems.has(path)) {
    selectedItems.delete(path);
    if (selectedItems.size === 0) {
      selectionAnchorIndex = -1;
    }
  } else {
    selectedItems.add(path);
    selectionAnchorIndex = index;
  }
  applySelectionToUi();
}

function getSelectedItems() {
  return [...selectedItems]
    .map((path) => getItemByPath(path))
    .filter(Boolean);
}

function handleItemSelection(path, { shiftKey = false, ctrlKey = false, metaKey = false } = {}) {
  const index = getItemIndex(path);
  if (index < 0) return;

  if (shiftKey && selectionAnchorIndex >= 0) {
    selectRange(selectionAnchorIndex, index);
    return;
  }

  if (ctrlKey || metaKey) {
    if (selectedItems.has(path)) selectedItems.delete(path);
    else selectedItems.add(path);
    selectionAnchorIndex = index;
    applySelectionToUi();
    return;
  }

  if (selectedItems.size === 1 && selectedItems.has(path)) {
    selectedItems.clear();
    selectionAnchorIndex = -1;
    applySelectionToUi();
    return;
  }

  selectSingleItem(path);
}

function rectsIntersect(a, b) {
  return !(a.right < b.left || a.left > b.right || a.bottom < b.top || a.top > b.bottom);
}

function getMarqueeRect(x1, y1, x2, y2) {
  const left = Math.min(x1, x2);
  const top = Math.min(y1, y2);
  const width = Math.abs(x2 - x1);
  const height = Math.abs(y2 - y1);
  return { left, top, width, height, right: left + width, bottom: top + height };
}

function getEntriesInMarquee(rect) {
  const domRect = {
    left: rect.left,
    top: rect.top,
    right: rect.right,
    bottom: rect.bottom,
  };
  const paths = [];
  document.querySelectorAll(".cs-file-entry").forEach((entry) => {
    if (rectsIntersect(domRect, entry.getBoundingClientRect())) {
      paths.push(entry.dataset.path);
    }
  });
  return paths;
}

function clearMarqueePreview() {
  document.querySelectorAll(".cs-file-entry.is-marquee-preview").forEach((entry) => {
    entry.classList.remove("is-marquee-preview");
  });
}

function previewMarqueeSelection(rect) {
  const paths = new Set(getEntriesInMarquee(rect));
  document.querySelectorAll(".cs-file-entry").forEach((entry) => {
    entry.classList.toggle("is-marquee-preview", paths.has(entry.dataset.path));
  });
}

function applyMarqueeSelection(rect, addToSelection) {
  const paths = getEntriesInMarquee(rect);
  if (!addToSelection) {
    selectedItems.clear();
  }
  for (const path of paths) {
    selectedItems.add(path);
  }
  if (paths.length > 0) {
    const firstIndex = paths
      .map((path) => getItemIndex(path))
      .filter((index) => index >= 0)
      .sort((a, b) => a - b)[0];
    if (firstIndex !== undefined) selectionAnchorIndex = firstIndex;
  }
  applySelectionToUi();
}

/** マウスドラッグで範囲選択 */
function bindMarqueeSelection() {
  const wrap = document.getElementById("cs-table-wrap");
  const marquee = document.getElementById("cs-marquee");
  if (!wrap || !marquee) return;

  let session = null;

  const endSession = () => {
    if (!session) return;
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseup", onMouseUp);
    document.body.classList.remove("cs-marquee-active");
    marquee.setAttribute("hidden", "");
    clearMarqueePreview();
    session = null;
  };

  const onMouseMove = (moveEvent) => {
    if (!session) return;

    const dx = Math.abs(moveEvent.clientX - session.startX);
    const dy = Math.abs(moveEvent.clientY - session.startY);
    if (!session.dragging) {
      if (dx < MARQUEE_DRAG_THRESHOLD && dy < MARQUEE_DRAG_THRESHOLD) return;
      session.dragging = true;
      suppressRowClick = true;
      document.body.classList.add("cs-marquee-active");
      marquee.removeAttribute("hidden");
    }

    const rect = getMarqueeRect(session.startX, session.startY, moveEvent.clientX, moveEvent.clientY);
    marquee.style.left = `${rect.left}px`;
    marquee.style.top = `${rect.top}px`;
    marquee.style.width = `${rect.width}px`;
    marquee.style.height = `${rect.height}px`;
    previewMarqueeSelection(rect);
  };

  const onMouseUp = (upEvent) => {
    if (!session) return;

    if (session.dragging) {
      const rect = getMarqueeRect(session.startX, session.startY, upEvent.clientX, upEvent.clientY);
      applyMarqueeSelection(rect, upEvent.shiftKey);
      window.setTimeout(() => {
        suppressRowClick = false;
      }, 0);
    }

    endSession();
  };

  wrap.addEventListener("mousedown", (e) => {
    if (e.button !== 0) return;
    if (session) return;

    const tbody = document.getElementById("cs-files-body");
    const iconGrid = document.getElementById("cs-icon-grid");
    if (!tbody && !iconGrid) return;

    const onEntry = e.target.closest(".cs-file-entry");
    const onStatusRow = e.target.closest(".cs-list-status-row, .cs-icon-grid-status");
    const onHeader = e.target.closest("thead");
    const onCheckbox = e.target.closest(".cs-select");
    const onWrapBackground = e.target === wrap;
    const onGridBackground = iconGrid && e.target === iconGrid;

    if (onCheckbox || onStatusRow || onHeader) return;
    if (onEntry && canDragMove() && selectedItems.has(onEntry.dataset.path)) return;
    if (!onEntry && !onWrapBackground && !onGridBackground) {
      const inListArea =
        (tbody && tbody.contains(e.target)) || (iconGrid && iconGrid.contains(e.target));
      if (!inListArea) return;
    }

    e.preventDefault();

    session = {
      startX: e.clientX,
      startY: e.clientY,
      dragging: false,
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  });
}

function hideContextMenu() {
  hideExplorerContextMenu();
  contextMenuItem = null;
}

function formatDateShort(ts) {
  if (!ts) return "—";
  const d = new Date(ts);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const h = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  return `${y}/${m}/${day} ${h}:${min}`;
}

function getItemTypeLabel(item) {
  if (item.type === "folder") return "フォルダー";
  const ext = getFileExtension(item.name).toLowerCase();
  const info = classifyFile(item.name);
  if (info.kind === "document" && ext === "pdf") return "PDF ドキュメント";
  if (ext) return `${ext.toUpperCase()} ${info.label}`;
  return info.label;
}

function getContextTargetItems(item) {
  if (item && selectedItems.has(item.path) && selectedItems.size > 1) {
    return [...selectedItems].map((p) => getItemByPath(p)).filter(Boolean);
  }
  return item ? [item] : [];
}

function getSelectedStorageItems() {
  return [...selectedItems].map((p) => getItemByPath(p)).filter(Boolean);
}

function setStorageClipboard(mode, items) {
  storageClipboard = {
    mode,
    items: items.map((i) => ({ path: i.path, type: i.type })),
  };
}

async function tryCompleteMovePickToPath(destPath) {
  if (!pendingMovePick?.items?.length) return false;
  await handleStorageMoveDrop(pendingMovePick.items, destPath);
  pendingMovePick = null;
  if (storageClipboard?.mode === "cut") storageClipboard = null;
  return true;
}

function startMovePick(items) {
  if (!items.length) return;
  pendingMovePick = { items: items.map((i) => ({ path: i.path, type: i.type })) };
  showToast("移動先のフォルダーをクリックしてください");
}

async function duplicateStorageItem(item) {
  if (item.type !== "file") {
    showToast("フォルダーの複製はまだできません", true);
    return;
  }
  try {
    await duplicateStorageFile(item.path);
    showToast("複製しました");
    await refreshListing();
  } catch (err) {
    showToast(err instanceof Error ? err.message : "複製に失敗しました", true);
  }
}

function renderPropertiesDl(item) {
  const isFolder = item.type === "folder";
  const name = item.name ?? currentPath.split("/").filter(Boolean).pop() ?? "—";
  return `<dl class="cs-dl">
    <dt>名前</dt><dd>${escapeHtml(name)}</dd>
    <dt>種類</dt><dd>${escapeHtml(getItemTypeLabel(item))}</dd>
    <dt>場所</dt><dd>${escapeHtml(getCurrentFolderLabel())}</dd>
    <dt>サイズ</dt><dd>${escapeHtml(isFolder ? "—" : formatBytes(item.sizeBytes))}</dd>
    <dt>更新日時</dt><dd>${escapeHtml(formatDateShort(item.updatedAt))}</dd>
    <dt>更新者</dt><dd>${escapeHtml(item.updatedBy ?? "—")}</dd>
  </dl>`;
}

function openPropertiesDialog(item) {
  const dialog = document.getElementById("cs-properties-dialog");
  const body = document.getElementById("cs-properties-dialog-body");
  if (!dialog || !body) return;
  body.innerHTML = renderPropertiesDl(item);
  dialog.showModal();
}

function openPropertiesForCurrentFolder() {
  const parts = currentPath.split("/").filter(Boolean);
  const name = parts[parts.length - 1] ?? "マイファイル";
  openPropertiesDialog({
    type: "folder",
    name,
    path: currentPath,
    updatedAt: null,
    updatedBy: null,
    sizeBytes: null,
  });
}

function buildDetailsPayload(item) {
  const displayItem = enrichItemWithExternalShare(item);
  const isFolder = item.type === "folder";
  const canPreview = !isFolder && canPreviewFile(item);
  return {
    heroHtml: renderFileTypeIcon(displayItem),
    name: item.name,
    typeLabel: getItemTypeLabel(item),
    sizeLabel: isFolder ? "—" : formatBytes(item.sizeBytes),
    updatedLabel: formatDateShort(item.updatedAt),
    updatedBy: item.updatedBy ?? "—",
    locationLabel: getCurrentFolderLabel(),
    primaryLabel: isFolder ? "開く" : canPreview ? "プレビュー" : "ダウンロード",
    primaryIcon: isFolder ? "folderOpen" : canPreview ? "eye" : "download",
    showShareLink: !isFolder,
    showDownload: !isFolder,
    showExternalShare: isFolder && canUseExternalSharePaths(),
  };
}

function bindSelectedItemDetailsPane(item) {
  updateDetailsPane(buildDetailsPayload(item));
  bindDetailsPaneActions({
    primary: () => {
      if (item.type === "folder") void openFolderByPath(item.path);
      else if (canPreviewFile(item)) previewFile(item);
      else {
        runStorageDownload(item.path, item.name, item.sizeBytes).catch((err) => {
          showToast(err.message, true);
        });
      }
    },
    share: () => openShareDialog([item]),
    download: () => {
      runStorageDownload(item.path, item.name, item.sizeBytes).catch((err) => {
        showToast(err.message, true);
      });
    },
    "external-share": () => {
      openExternalShareDialog({ path: item.path, existingFolder: true }).catch((err) =>
        showToast(err.message, true)
      );
    },
  });
}

/** 通常ストレージのファイル／フォルダー用コンテキスト項目 */
function buildFileContextActions(item) {
  const actions = [];
  if (item.type === "folder") {
    actions.push({ id: "open", label: "開く", icon: "folderOpen", keyHint: "Enter" });
  } else {
    if (canPreviewFile(item)) {
      if (isOfficePreviewableFilename(item.name)) {
        actions.push({
          id: "preview-submenu",
          label: "プレビュー",
          icon: "eye",
          keyHint: "Space",
          children: [
            { id: "preview-browser", label: "ブラウザで表示", icon: "eye" },
            { id: "preview-app", label: "アプリで表示", icon: "eye" },
          ],
        });
      } else {
        actions.push({ id: "preview", label: "プレビュー", icon: "eye", keyHint: "Space" });
      }
    }
    actions.push({ id: "download", label: "ダウンロード", icon: "download" });
  }
  actions.push({ id: "sep" });
  if (item.type === "file") {
    actions.push({ id: "share", label: "共有リンクを作成", icon: "share" });
  }
  actions.push({ id: "shortcut", label: "ショートカットリンク", icon: "link" });
  if (item.type === "folder" && canUseExternalSharePaths()) {
    actions.push({ id: "external-share", label: "外部共有フォルダ", icon: "globe" });
  }
  actions.push({ id: "sep" });
  actions.push({ id: "cut", label: "切り取り", icon: "cut", keyHint: "⌘X" });
  actions.push({ id: "copy", label: "コピー", icon: "clipboard", keyHint: "⌘C" });
  if (item.type === "file") {
    actions.push({ id: "duplicate", label: "複製", icon: "duplicate" });
  }
  actions.push({ id: "sep" });
  actions.push({ id: "rename", label: "名前の変更", icon: "rename", keyHint: "F2" });
  actions.push({ id: "move", label: "移動", icon: "moveTo" });
  actions.push({ id: "sep" });
  actions.push({ id: "agent", label: "AI エージェント連携", icon: "ai" });
  actions.push({ id: "properties", label: "プロパティ", icon: "info", keyHint: "⌥Enter" });
  actions.push({ id: "sep" });
  actions.push({ id: "delete", label: "削除", icon: "trash", keyHint: "Delete", danger: true });
  return actions;
}

function buildMultiFileContextActions() {
  const actions = [];
  const fileCount = getSelectedFileItems().length;
  if (fileCount > 0) {
    actions.push({ id: "share-selected", label: "共有リンクを作成", icon: "share" });
  }
  actions.push({ id: "shortcut-selected", label: "ショートカットリンク", icon: "link" });
  if (fileCount > 0 || getSelectedStorageItems().some((i) => i.type === "folder")) {
    actions.push({ id: "download-selected", label: "ダウンロード", icon: "download" });
  }
  actions.push({ id: "sep" });
  actions.push({ id: "cut-selected", label: "切り取り", icon: "cut", keyHint: "⌘X" });
  actions.push({ id: "copy-selected", label: "コピー", icon: "clipboard", keyHint: "⌘C" });
  actions.push({ id: "move-selected", label: "移動", icon: "moveTo" });
  actions.push({ id: "sep" });
  actions.push({ id: "delete-selected", label: "削除", icon: "trash", keyHint: "Delete", danger: true });
  return actions;
}

/** 単一項目のコンテキストメニュー（公開サイト） */
function showWebSiteContextMenu(clientX, clientY, item) {
  contextMenuItem = item;
  const actions = [];
  if (item.isWebSiteRoot) {
    actions.push({ id: "open", label: "開く", icon: "folderOpen" });
    if (item.webSiteMeta?.public_url) {
      actions.push({ id: "open-public-url", label: "公開URLを開く", icon: "globe" });
    }
    actions.push({ id: "open-web-app", label: "ウェブサイト公開アプリで開く", icon: "globe" });
  } else if (isWebSiteFileView()) {
    if (item.type === "folder") {
      actions.push({ id: "open", label: "開く", icon: "folderOpen" });
      actions.push({ id: "rename", label: "名称変更", icon: "rename" });
      actions.push({ id: "sep" });
      actions.push({ id: "delete", label: "削除", icon: "trash", danger: true });
    } else {
      const relPath = getWebSiteRelPath(item);
      if (relPath && isEditableWebSiteFilePath(relPath)) {
        actions.push({ id: "edit", label: "編集", icon: "rename" });
      }
      actions.push({ id: "download", label: "ダウンロード", icon: "download" });
      actions.push({ id: "rename", label: "名称変更", icon: "rename" });
      actions.push({ id: "open-web-app", label: "ウェブサイト公開アプリで開く", icon: "globe" });
      actions.push({ id: "sep" });
      actions.push({ id: "delete", label: "削除", icon: "trash", danger: true });
    }
  } else if (item.type === "folder") {
    actions.push({ id: "open", label: "開く", icon: "folderOpen" });
  } else {
    actions.push({ id: "download", label: "ダウンロード", icon: "download" });
    actions.push({ id: "open-web-app", label: "ウェブサイト公開アプリで開く", icon: "globe" });
  }

  openExplorerContextMenu({
    x: clientX,
    y: clientY,
    title: item.name,
    actions,
    onAction: (action) => handleWebSiteContextAction(action, item),
  });
}

function handleWebSiteContextAction(action, item) {
  hideContextMenu();
  if (action === "open") {
    navigateWebSiteItem(item);
    return;
  }
  if (action === "open-public-url") {
    const site = item.webSiteMeta ?? getWebSiteById(currentWebSiteId ?? "");
    if (site?.public_url) {
      const absolute = site.public_url.startsWith("http")
        ? site.public_url
        : `${window.location.origin}${site.public_url}`;
      window.open(absolute, "_blank", "noopener,noreferrer");
    }
    return;
  }
  if (action === "open-web-app") {
    const parsed = parseWspPath(item.path);
    const siteId = parsed?.siteId ?? currentWebSiteId;
    const url = new URL("/apps/website-publish/", window.location.origin);
    if (siteId) url.searchParams.set("site", siteId);
    window.open(url.toString(), "_blank", "noopener,noreferrer");
    return;
  }
  if (action === "download" && item.webSiteId) {
    const relPath = getWebSiteRelPath(item);
    if (relPath) downloadWebSiteFile(item.webSiteId, relPath);
    return;
  }
  if (action === "edit") {
    const relPath = getWebSiteRelPath(item);
    if (relPath) {
      openWebSiteTextEditor(relPath).catch((err) => {
        showToast(err instanceof Error ? err.message : "編集を開けませんでした", true);
      });
    }
    return;
  }
  if (action === "rename") {
    renameWebSiteItem(item);
    return;
  }
  if (action === "delete") {
    deleteWebSiteSelection([item.path]);
    return;
  }
}

function navigateWebSiteItem(item) {
  if (item.isWebSiteRoot) {
    const parsed = parseWspPath(item.path);
    if (!parsed?.siteId) return;
    currentWebSiteId = parsed.siteId;
    webSiteDir = "";
    selectedItems.clear();
    selectionAnchorIndex = -1;
    updateToolbarForView();
    refreshListing();
    return;
  }
  if (item.type === "folder") {
    const parsed = parseWspPath(item.path);
    if (!parsed) return;
    currentWebSiteId = parsed.siteId;
    webSiteDir = parsed.relPath;
    selectedItems.clear();
    selectionAnchorIndex = -1;
    refreshListing();
    return;
  }
  if (item.type === "file" && item.webSiteId) {
    const relPath = getWebSiteRelPath(item);
    if (!relPath) return;
    if (isWebSiteFileView() && isEditableWebSiteFilePath(relPath)) {
      openWebSiteTextEditor(relPath).catch((err) => {
        showToast(err instanceof Error ? err.message : "編集を開けませんでした", true);
      });
      return;
    }
    downloadWebSiteFile(item.webSiteId, relPath);
  }
}

function showContextMenu(clientX, clientY, item) {
  if (trashView || item.isTrash) {
    showTrashContextMenu(clientX, clientY, item);
    return;
  }
  if (webSitesView || item.isWebSite) {
    showWebSiteContextMenu(clientX, clientY, item);
    return;
  }

  contextMenuItem = item;
  openExplorerContextMenu({
    x: clientX,
    y: clientY,
    title: item.name,
    actions: buildFileContextActions(item),
    onAction: (action) => handleContextAction(action, item),
  });
}

/** 複数選択時のコンテキストメニュー */
function showMultiContextMenu(clientX, clientY) {
  if (trashView) {
    showTrashMultiContextMenu(clientX, clientY);
    return;
  }
  if (webSitesView && !isWebSiteFileView()) {
    hideContextMenu();
    return;
  }

  contextMenuItem = null;
  const count = selectedItems.size;
  if (isWebSiteFileView()) {
    openExplorerContextMenu({
      x: clientX,
      y: clientY,
      title: `${count} 件を選択中`,
      actions: [
        { id: "download-selected", label: "選択項目をダウンロード", icon: "download" },
        { id: "sep" },
        { id: "delete-selected", label: "選択項目を削除", icon: "trash", danger: true },
      ],
      onAction: (action) => handleWebSiteMultiContextAction(action),
    });
    return;
  }

  openExplorerContextMenu({
    x: clientX,
    y: clientY,
    title: `${count} 件を選択中`,
    actions: buildMultiFileContextActions(),
    onAction: (action) => handleMultiContextAction(action),
  });
}

/** 公開サイト内の複数選択コンテキストメニュー操作 */
async function handleWebSiteMultiContextAction(action) {
  hideContextMenu();
  const paths = [...selectedItems];
  if (paths.length === 0) return;

  if (action === "delete-selected") {
    await deleteWebSiteSelection(paths);
    return;
  }

  if (action === "download-selected" && currentWebSiteId) {
    try {
      const files = await listWebSiteFiles(currentWebSiteId);
      const relPaths = paths
        .map((path) => {
          const item = getItemByPath(path);
          return item ? getWebSiteRelPath(item) : "";
        })
        .filter(Boolean);
      const filePaths = expandWebSitePathsToFiles(relPaths, files).filter((p) =>
        files.some((f) => f.path === p)
      );
      for (const path of filePaths) {
        downloadWebSiteFile(currentWebSiteId, path);
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : "ダウンロードに失敗しました", true);
    }
  }
}

/** ごみ箱: 単一項目のコンテキストメニュー */
function showTrashContextMenu(clientX, clientY, item) {
  contextMenuItem = item;
  openExplorerContextMenu({
    x: clientX,
    y: clientY,
    title: item.name,
    actions: [
      { id: "trash-restore", label: "元の場所に復元", icon: "restore" },
      { id: "sep" },
      { id: "trash-purge", label: "完全に削除", icon: "trash", danger: true },
    ],
    onAction: (action) => handleTrashContextAction(action, item),
  });
}

/** ごみ箱: 複数選択時のコンテキストメニュー */
function showTrashMultiContextMenu(clientX, clientY) {
  contextMenuItem = null;
  openExplorerContextMenu({
    x: clientX,
    y: clientY,
    title: `${selectedItems.size} 件を選択中`,
    actions: [
      { id: "trash-restore-selected", label: "元の場所に復元", icon: "restore" },
      { id: "sep" },
      { id: "trash-purge-selected", label: "完全に削除", icon: "trash", danger: true },
    ],
    onAction: (action) => handleTrashMultiContextAction(action),
  });
}

/** 一覧余白の右クリックメニュー */
function showEmptyContextMenu(clientX, clientY) {
  if (trashView || webSitesView || searchActive) return;
  openExplorerContextMenu({
    x: clientX,
    y: clientY,
    actions: [
      { id: "ctx-mkdir", label: "新しいフォルダー", icon: "folderPlus" },
      { id: "ctx-upload", label: "ファイルをアップロード", icon: "upload" },
      { id: "ctx-upload-folder", label: "フォルダーをアップロード", icon: "upload" },
      { id: "sep" },
      { id: "ctx-reload", label: "再読み込み", icon: "refresh" },
      { id: "ctx-properties", label: "プロパティ", icon: "info" },
    ],
    onAction: (action) => handleEmptyContextAction(action),
  });
}

function handleEmptyContextAction(action) {
  if (action === "ctx-mkdir") {
    handleMkdir().catch((err) => showToast(err.message, true));
    return;
  }
  if (action === "ctx-upload") {
    document.getElementById("cs-upload-input")?.click();
    return;
  }
  if (action === "ctx-upload-folder") {
    document.getElementById("cs-upload-folder-input")?.click();
    return;
  }
  if (action === "ctx-reload") {
    refreshListing();
    return;
  }
  if (action === "ctx-properties") {
    openPropertiesForCurrentFolder();
  }
}

function handleTrashContextAction(action, item) {
  switch (action) {
    case "trash-restore":
      handleTrashRestore([item]);
      break;
    case "trash-purge":
      handleTrashPurge([item]);
      break;
    default:
      break;
  }
}

function handleTrashMultiContextAction(action) {
  switch (action) {
    case "trash-restore-selected":
      handleTrashRestore();
      break;
    case "trash-purge-selected":
      handleTrashPurge();
      break;
    default:
      break;
  }
}

function handleMultiContextAction(action) {
  switch (action) {
    case "share-selected":
      openShareDialog(getSelectedFileItems());
      break;
    case "shortcut-selected":
      openShortcutDialogFromSelection();
      break;
    case "download-selected":
      handleDownloadSelected();
      break;
    case "cut-selected":
      setStorageClipboard("cut", getSelectedStorageItems());
      showToast("切り取りました");
      break;
    case "copy-selected":
      setStorageClipboard("copy", getSelectedStorageItems());
      showToast("コピーしました");
      break;
    case "move-selected":
      startMovePick(getSelectedStorageItems());
      break;
    case "delete-selected":
      handleDelete();
      break;
    default:
      break;
  }
}

function handleContextAction(action, item) {
  const targets = getContextTargetItems(item);
  switch (action) {
    case "open":
      void openFolderByPath(item.path);
      break;
    case "preview":
    case "preview-browser":
      previewFile(item);
      break;
    case "preview-app":
      openOfficeInDesktopAppByPath(item.path).catch((err) => {
        showToast(err.message ?? "アプリで開けませんでした", true);
      });
      break;
    case "download":
      runStorageDownload(item.path, item.name, item.sizeBytes).catch((err) => {
        showToast(err.message, true);
      });
      break;
    case "share":
      openShareDialog([item]);
      break;
    case "shortcut":
      openShortcutDialogForItem(item);
      break;
    case "external-share":
      openExternalShareDialog({ path: item.path, existingFolder: true });
      break;
    case "cut":
      setStorageClipboard("cut", targets);
      showToast("切り取りました");
      break;
    case "copy":
      setStorageClipboard("copy", targets);
      showToast("コピーしました");
      break;
    case "duplicate":
      void duplicateStorageItem(item);
      break;
    case "move":
      startMovePick(targets);
      break;
    case "agent":
      selectSingleItem(item.path);
      document.getElementById("cs-agent-btn")?.click();
      break;
    case "properties":
      openPropertiesDialog(item);
      break;
    case "rename":
      renameItem(item);
      break;
    case "delete":
      deleteItem(item);
      break;
    default:
      break;
  }
}

async function openFolderByPath(path) {
  if (await tryCompleteMovePickToPath(path)) return;
  currentPath = path;
  selectedItems.clear();
  selectionAnchorIndex = -1;
  refreshListing();
  renderRoots();
}

function openFolderItem(item) {
  void openFolderByPath(item.path);
}

function updateOfficePreviewFooter(info) {
  currentOfficePreviewInfo = info;
  const browserBtn = document.getElementById("cs-preview-office-browser");
  const appBtn = document.getElementById("cs-preview-office-app");
  const isOffice = Boolean(info);
  if (browserBtn) browserBtn.hidden = !isOffice;
  if (appBtn) appBtn.hidden = !isOffice || !info?.desktopScheme;
}

function updateExcalidrawPreviewFooter(item) {
  const editBtn = document.getElementById("cs-preview-excalidraw-edit");
  if (!editBtn) return;
  const show = Boolean(item && isExcalidrawFilename(item.name));
  editBtn.hidden = !show;
  if (show) editBtn.dataset.path = item.path;
}

function closePreview() {
  document.getElementById("cs-preview-dialog")?.close();
}

/** プレビューダイアログ閉鎖時の後片付け（close イベントから1回だけ呼ぶ） */
function cleanupPreview() {
  const body = document.getElementById("cs-preview-body");
  if (body) {
    unmountModel3dPreview(body);
    unmountExcalidrawPreview(body);
    clearOfficePreview(body);
    body.classList.remove("cs-preview-body--model3d", "cs-preview-body--excalidraw");
    body.innerHTML = "";
  }
  clearSessionPreviewCache();
  updateOfficePreviewFooter(null);
  updateExcalidrawPreviewFooter(null);
  previewPath = null;
  previewQueue = [];
  previewIndex = -1;
  previewLoadToken += 1;
  updatePreviewNavUi();
}

function setupPreviewQueue(item) {
  previewQueue = getSameCategoryPreviewItems(listItems, item);
  previewIndex = previewQueue.findIndex((entry) => entry.path === item.path);
  if (previewIndex < 0) {
    previewQueue = [item];
    previewIndex = 0;
  }
}

function updatePreviewNavUi() {
  const prevBtn = document.getElementById("cs-preview-prev");
  const nextBtn = document.getElementById("cs-preview-next");
  const counter = document.getElementById("cs-preview-counter");
  const hasMultiple = previewQueue.length > 1;

  if (prevBtn) {
    prevBtn.hidden = !hasMultiple;
    prevBtn.disabled = previewIndex <= 0;
  }
  if (nextBtn) {
    nextBtn.hidden = !hasMultiple;
    nextBtn.disabled = previewIndex < 0 || previewIndex >= previewQueue.length - 1;
  }
  if (counter) {
    counter.hidden = !hasMultiple;
    counter.textContent = hasMultiple ? `${previewIndex + 1} / ${previewQueue.length}` : "";
  }
}

function shouldWarnLargePreview(item) {
  if (!needsLargePreviewWarning(item)) return false;
  return (item.sizeBytes ?? 0) > PREVIEW_LARGE_WARNING_BYTES;
}

function showLargePreviewWarning(item, loadToken) {
  const body = document.getElementById("cs-preview-body");
  const title = document.getElementById("cs-preview-title");
  if (!body || !title) return;

  title.textContent = item.name;
  body.innerHTML = `
    <div class="cs-preview-warning">
      <p>このファイルは ${escapeHtml(formatBytes(item.sizeBytes))} で、10 MB を超えています。プレビューには時間がかかるか、ブラウザが重くなる場合があります。</p>
      <button type="button" class="cs-btn cs-btn-primary" id="cs-preview-large-continue">プレビューを続行</button>
    </div>`;

  document.getElementById("cs-preview-large-continue")?.addEventListener("click", () => {
    if (loadToken !== previewLoadToken) return;
    loadPreviewContent(item, { acknowledgeLarge: true, loadToken });
  });
}

async function renderPreviewBlob(item, blob, body, options = {}) {
  unmountModel3dPreview(body);
  unmountExcalidrawPreview(body);
  clearOfficePreview(body);
  body.classList.remove(
    "cs-preview-body--model3d",
    "cs-preview-body--office",
    "cs-preview-body--excalidraw"
  );
  const objectUrl = getSessionPreviewObjectUrl(item.path, item.updatedAt, blob);
  const kind = classifyFile(item.name).kind;

  if (kind === "image") {
    body.innerHTML = `<img src="${objectUrl}" alt="${escapeHtml(item.name)}">`;
    return;
  }

  if (kind === "video") {
    body.innerHTML = `<video src="${objectUrl}" controls autoplay playsinline></video>`;
    return;
  }

  if (kind === "audio") {
    body.innerHTML = `<audio src="${objectUrl}" controls autoplay></audio>`;
    return;
  }

  if (kind === "document" && /\.pdf$/i.test(item.name)) {
    body.innerHTML = `<iframe src="${objectUrl}" title="${escapeHtml(item.name)}"></iframe>`;
    return;
  }

  if (kind === "text" || kind === "code") {
    const text = await blob.text();
    const maxLen = 512000;
    const display = text.length > maxLen ? `${text.slice(0, maxLen)}\n\n…（表示を省略）` : text;
    body.innerHTML = `<pre>${escapeHtml(display)}</pre>`;
    return;
  }

  if (kind === "excalidraw" || isExcalidrawFilename(item.name)) {
    await mountExcalidrawPreview(body, blob, item.name);
    return;
  }

  if (kind === "model3d") {
    body.classList.add("cs-preview-body--model3d");
    const modelBlob = ensureModelBlobType(blob, item.name);
    const objectUrl = URL.createObjectURL(modelBlob);
    try {
      await mountModel3dPreview(body, objectUrl, item.name, {
        isStale: () => options.loadToken !== previewLoadToken,
      });
    } catch (error) {
      URL.revokeObjectURL(objectUrl);
      throw error;
    }
    return;
  }

  body.innerHTML = '<p class="cs-preview-loading">このファイルはプレビューできません</p>';
}

async function loadPreviewContent(item, options = {}) {
  const { acknowledgeLarge = false, loadToken = previewLoadToken } = options;
  const dialog = document.getElementById("cs-preview-dialog");
  const title = document.getElementById("cs-preview-title");
  const body = document.getElementById("cs-preview-body");
  if (!dialog || !title || !body) return;

  previewPath = item.path;
  title.textContent = item.name;
  updatePreviewNavUi();

  const kind = classifyFile(item.name).kind;

  if (shouldWarnLargePreview(item) && !acknowledgeLarge) {
    showLargePreviewWarning(item, loadToken);
    return;
  }

  if (kind === "model3d") {
    if (!getSessionPreviewBlob(item.path, item.updatedAt) && !body.querySelector(".cs-model3d-viewer")) {
      body.innerHTML = '<p class="cs-preview-loading">読み込み中…</p>';
    }
  } else if (!getSessionPreviewBlob(item.path, item.updatedAt)) {
    body.innerHTML = '<p class="cs-preview-loading">読み込み中…</p>';
  }

  if (isOfficePreviewableFilename(item.name)) {
    try {
      const info = await fetchOfficePreviewInfo(item.path);
      if (loadToken !== previewLoadToken) return;
      renderOfficePreview(body, info, item.name);
      updateOfficePreviewFooter(info);
      updateExcalidrawPreviewFooter(null);
    } catch (err) {
      if (loadToken !== previewLoadToken) return;
      updateOfficePreviewFooter(null);
      updateExcalidrawPreviewFooter(null);
      body.innerHTML = `<p class="cs-preview-loading">${escapeHtml(err.message)}</p>`;
    }
    return;
  }

  updateOfficePreviewFooter(null);
  updateExcalidrawPreviewFooter(
    isExcalidrawFilename(item.name) ? item : null
  );

  try {
    const { blob } = await resolvePreviewBlob(item, fetchDownloadBlob);
    if (loadToken !== previewLoadToken) return;
    await renderPreviewBlob(item, blob, body, { loadToken });
  } catch (err) {
    if (loadToken !== previewLoadToken) return;
    body.innerHTML = `<p class="cs-preview-loading">${escapeHtml(err.message)}</p>`;
  }
}

function previewAdjacent(delta) {
  if (previewQueue.length <= 1) return;
  const nextIndex = previewIndex + delta;
  if (nextIndex < 0 || nextIndex >= previewQueue.length) return;

  previewIndex = nextIndex;
  previewLoadToken += 1;
  const item = previewQueue[previewIndex];
  const dialog = document.getElementById("cs-preview-dialog");
  dialog?.showModal();
  loadPreviewContent(item, { loadToken: previewLoadToken });
}

/** ファイルをプレビュー */
async function previewFile(item) {
  const dialog = document.getElementById("cs-preview-dialog");
  if (!dialog) return;

  setupPreviewQueue(item);
  previewLoadToken += 1;
  const loadToken = previewLoadToken;
  dialog.showModal();
  await loadPreviewContent(item, { loadToken });
}

async function renameItem(item) {
  const newName = prompt("新しい名前", item.name);
  if (!newName?.trim() || newName === item.name) return;

  try {
    await apiRequest("rename", {
      method: "PATCH",
      body: JSON.stringify({ path: item.path, newName: newName.trim(), type: item.type }),
    });
    selectedItems.clear();
    showToast("名前を変更しました");
    await refreshListing();
  } catch (err) {
    showToast(err.message, true);
  }
}

async function deleteItem(item) {
  if (!confirm(`「${item.name}」をごみ箱に移動しますか？`)) return;
  await deleteItemsToTrash([{ path: item.path, item }]);
}

/** 選択項目をごみ箱へ（並列削除・進捗 UI） */
async function deleteItemsToTrash(entries) {
  const tasks = entries.filter((entry) => entry.item);
  const total = tasks.length;
  if (total === 0) return;

  let done = 0;
  const failures = [];
  const succeededPaths = [];

  deleteProgress.start(total);
  deleteProgress.update(0, total, tasks[0]?.item?.name ?? "");

  const deleteBtn = document.getElementById("cs-delete-btn");
  const prevDeleteDisabled = deleteBtn?.disabled;
  if (deleteBtn) deleteBtn.disabled = true;

  try {
    await runParallelQueue(tasks, PARALLEL_DELETE, async ({ path, item }) => {
      deleteProgress.update(done, total, item.name);
      try {
        await apiRequest("delete", {
          method: "DELETE",
          body: JSON.stringify({ path, type: item.type }),
        });
        succeededPaths.push(path);
      } catch (err) {
        failures.push({ name: item.name, message: err.message });
      } finally {
        done += 1;
        deleteProgress.update(done, total, item.name);
      }
    });

    for (const path of succeededPaths) {
      selectedItems.delete(path);
    }

    if (failures.length === 0) {
      showTrashMovedToast(total === 1 ? undefined : `${total} 件をごみ箱に移動しました`);
    } else if (succeededPaths.length === 0) {
      deleteProgress.fail();
      showToast(failures[0]?.message ?? "削除に失敗しました", true);
      return;
    } else {
      showTrashMovedToast(
        `${succeededPaths.length} 件をごみ箱に移動、${failures.length} 件失敗`
      );
    }

    if (succeededPaths.length > 0) {
      await refreshListing();
    }
    deleteProgress.finish();
  } catch (err) {
    deleteProgress.fail();
    showToast(err.message ?? "削除に失敗しました", true);
  } finally {
    if (deleteBtn) deleteBtn.disabled = prevDeleteDisabled ?? false;
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatBytes(bytes) {
  if (bytes == null) return "—";
  const units = ["B", "KB", "MB", "GB", "TB"];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${value.toFixed(unit === 0 ? 0 : 1)} ${units[unit]}`;
}

function formatDate(ts) {
  if (!ts) return "—";
  return new Date(ts).toLocaleString("ja-JP");
}

function showToast(message, isError = false, action = null) {
  const toast = document.getElementById("cs-toast");
  if (!toast) return;

  const text = String(message ?? "").trim();
  if (!text) {
    toast.hidden = true;
    toast.textContent = "";
    return;
  }

  clearTimeout(showToast._timer);
  toast.classList.toggle("is-error", isError);
  toast.classList.toggle("has-action", Boolean(action));

  if (action) {
    toast.innerHTML = `
      <p class="cs-toast-message">${escapeHtml(message)}</p>
      <button type="button" class="cs-toast-action">${escapeHtml(action.label)}</button>`;
    toast.querySelector(".cs-toast-action")?.addEventListener("click", () => {
      toast.hidden = true;
      action.onClick();
    });
  } else {
    toast.textContent = text;
  }

  toast.hidden = false;
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
    toast.textContent = "";
    toast.innerHTML = "";
  }, action ? 8000 : 3500);
}

/** ごみ箱へ移動したあとのトースト（ごみ箱を開くボタン付き） */
function showTrashMovedToast(message = "ごみ箱に移動しました") {
  showToast(message, false, {
    label: "ごみ箱に移動",
    onClick: () => enterTrashView(),
  });
}

function setLoading(loading) {
  document.getElementById("cs-main")?.classList.toggle("is-loading", loading);
}

function loadSortPreference() {
  try {
    const raw = sessionStorage.getItem(SORT_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    const allowedFields = ["name", "updatedAt", "createdAt", "createdBy", "updatedBy", "size"];
    if (allowedFields.includes(parsed.field)) sortField = parsed.field;
    if (parsed.order === "asc" || parsed.order === "desc") sortOrder = parsed.order;
  } catch {
    /* ignore */
  }
}

function saveSortPreference() {
  sessionStorage.setItem(SORT_STORAGE_KEY, JSON.stringify({ field: sortField, order: sortOrder }));
}

function syncSortSelect() {
  const select = document.getElementById("cs-sort-field");
  if (!select) return;
  const option = select.querySelector(`option[value="${sortField}"]`);
  if (option) select.value = sortField;
}

function updateSortUi() {
  syncSortSelect();
  const orderBtn = document.getElementById("cs-sort-order");
  if (orderBtn) orderBtn.textContent = sortOrder === "asc" ? "昇順" : "降順";

  document.querySelectorAll(".cs-sortable-th").forEach((th) => {
    const field = th.dataset.sort;
    const isActive = field === sortField;
    th.classList.toggle("is-sorted", isActive);
    const indicator = th.querySelector(".cs-sort-indicator");
    if (indicator) {
      indicator.textContent = isActive ? (sortOrder === "asc" ? "▲" : "▼") : "";
    }
  });
  syncExplorerMenuState({ sortField, sortOrder, viewMode });
}

function getTableColSpan() {
  if (isAlternateView()) return 6;
  return searchActive ? 6 : 5;
}

function readSearchForm() {
  searchQuery = document.getElementById("cs-search-input")?.value?.trim() ?? "";
  searchScope = document.getElementById("cs-search-scope")?.value ?? "folder";
  searchUpdatedFrom = document.getElementById("cs-search-updated-from")?.value ?? "";
  searchUpdatedTo = document.getElementById("cs-search-updated-to")?.value ?? "";
}

function hasSearchCriteria() {
  return Boolean(searchQuery || searchUpdatedFrom || searchUpdatedTo);
}

const LIST_GRID_COLS_DEFAULT =
  "36px minmax(200px, 1fr) 100px 148px 120px";
const LIST_GRID_COLS_SEARCH =
  "36px minmax(160px, 1fr) minmax(72px, 120px) 88px 132px 96px";
const LIST_GRID_COLS_MOBILE = "28px minmax(0, 1fr) 92px 74px";
const LIST_GRID_COLS_MOBILE_SEARCH =
  "28px minmax(0, 1fr) 72px 92px 74px";

function syncListTableGridColumns() {
  const table = document.getElementById("cs-files-table");
  if (!table) return;
  let cols = searchActive ? LIST_GRID_COLS_SEARCH : LIST_GRID_COLS_DEFAULT;
  if (isMobileLayout()) {
    cols = searchActive ? LIST_GRID_COLS_MOBILE_SEARCH : LIST_GRID_COLS_MOBILE;
  }
  table.style.setProperty("--cs-list-cols", cols);
}

function updateSearchUi() {
  const table = document.getElementById("cs-files-table");
  const locationTh = document.getElementById("cs-search-location-th");
  const clearBtn = document.getElementById("cs-search-clear");
  const statusEl = document.getElementById("cs-search-status");

  table?.classList.toggle("is-search-mode", searchActive);
  if (locationTh) locationTh.hidden = !searchActive;
  syncListTableGridColumns();
  if (clearBtn) clearBtn.hidden = !searchActive;

  if (statusEl) {
    if (searchActive && searchStatusText) {
      statusEl.hidden = false;
      statusEl.textContent = searchStatusText;
    } else {
      statusEl.hidden = true;
      statusEl.textContent = "";
    }
  }
}

function applySearch() {
  readSearchForm();
  if (!hasSearchCriteria()) {
    showToast("ファイル名または更新日時の範囲を指定してください", true);
    return;
  }
  searchActive = true;
  selectedItems.clear();
  selectionAnchorIndex = -1;
  updateSearchUi();
  loadSearchResults();
}

function clearSearch() {
  searchActive = false;
  searchStatusText = "";
  selectedItems.clear();
  selectionAnchorIndex = -1;
  updateSearchUi();
  loadDirectory();
}

function refreshListing() {
  syncViewModeForCurrentPath();
  recordPathHistory();
  if (trashView) loadTrash();
  else if (webSitesView) {
    if (currentWebSiteId) loadWebSiteFiles();
    else loadWebSites();
  } else if (searchActive) loadSearchResults();
  else loadDirectory();
}

function bindSearchControls() {
  document.getElementById("cs-search-btn")?.addEventListener("click", applySearch);
  document.getElementById("cs-search-clear")?.addEventListener("click", () => {
    const input = document.getElementById("cs-search-input");
    const from = document.getElementById("cs-search-updated-from");
    const to = document.getElementById("cs-search-updated-to");
    if (input) input.value = "";
    if (from) from.value = "";
    if (to) to.value = "";
    searchQuery = "";
    searchUpdatedFrom = "";
    searchUpdatedTo = "";
    clearSearch();
  });

  document.getElementById("cs-search-input")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      applySearch();
    }
  });
}

function buildSearchRequestPath(pathSnapshot, offset) {
  const params = new URLSearchParams({
    path: pathSnapshot,
    offset: String(offset),
    limit: String(LIST_PAGE_SIZE),
    sort: sortField,
    order: sortOrder,
    scope: searchScope,
    q: searchQuery,
  });
  if (searchUpdatedFrom) params.set("updatedFrom", searchUpdatedFrom);
  if (searchUpdatedTo) params.set("updatedTo", searchUpdatedTo);
  return `search?${params.toString()}`;
}

async function loadSearchResults() {
  if (!currentPath) return;

  syncViewModeForCurrentPath();
  readSearchForm();
  if (!hasSearchCriteria()) {
    clearSearch();
    return;
  }

  const generation = ++listLoadGeneration;
  resetThumbnailLoads(generation);
  const pathSnapshot = currentPath;

  listItems = [];
  renderBreadcrumb();
  setFileListLoading();
  setLoading(true);
  updateSearchUi();

  let offset = 0;
  let total = null;

  try {
    while (true) {
      const data = await apiRequest(buildSearchRequestPath(pathSnapshot, offset));

      if (generation !== listLoadGeneration || currentPath !== pathSnapshot) return;

      if (total === null) {
        total = data.total ?? data.items?.length ?? 0;
        const scopeLabel = SEARCH_SCOPE_LABELS[data.search?.scope ?? searchScope] ?? "";
        const queryLabel = (data.search?.query ?? searchQuery) || "（名前指定なし）";
        searchStatusText = `検索結果: ${total} 件 · ${scopeLabel} · ${queryLabel}`;
        updateSearchUi();

        if (total === 0) {
          setFileListEmpty("該当するファイルがありません");
          break;
        }
        setLoading(false);
      }

      const pageItems = data.items ?? [];
      listItems.push(...pageItems);
      appendFileListRows(pageItems);
      offset += pageItems.length;

      if (!data.hasMore || pageItems.length === 0) {
        clearFileListStatusRows();
        break;
      }

      setFileListLoadingMore(offset, total);
    }

    if (generation === listLoadGeneration) {
      await loadQuota();
    }
  } catch (err) {
    if (generation === listLoadGeneration) {
      showToast(err.message, true);
      setFileListEmpty("検索に失敗しました");
    }
  } finally {
    if (generation === listLoadGeneration) {
      setLoading(false);
      clearFileListStatusRows();
    }
  }
}

function applySort(field, { toggle = false } = {}) {
  if (toggle && sortField === field) {
    sortOrder = sortOrder === "asc" ? "desc" : "asc";
  } else {
    sortField = field;
    if (!toggle) sortOrder = "asc";
  }
  saveSortPreference();
  updateSortUi();
  if (directoryManifestLoaded && !searchActive && !trashView && !webSitesView) {
    listItems = sortStorageListItems(listItems, sortField, sortOrder);
    renderFileList();
    return;
  }
  refreshListing();
}

/** @param {"asc" | "desc"} order */
function setSortOrder(order) {
  if (order !== "asc" && order !== "desc") return;
  if (sortOrder === order) {
    updateSortUi();
    return;
  }
  sortOrder = order;
  saveSortPreference();
  updateSortUi();
  if (directoryManifestLoaded && !searchActive && !trashView && !webSitesView) {
    listItems = sortStorageListItems(listItems, sortField, sortOrder);
    renderFileList();
    return;
  }
  refreshListing();
}

function buildListRequestPath(pathSnapshot, offset) {
  return `list?path=${encodeURIComponent(pathSnapshot)}&offset=${offset}&limit=${LIST_PAGE_SIZE}&sort=${encodeURIComponent(sortField)}&order=${encodeURIComponent(sortOrder)}`;
}

function bindSortControls() {
  document.getElementById("cs-sort-field")?.addEventListener("change", (e) => {
    applySort(e.target.value);
  });

  document.getElementById("cs-sort-order")?.addEventListener("click", () => {
    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  });

  document.getElementById("cs-files-table")?.addEventListener("click", (e) => {
    const th = e.target.closest(".cs-sortable-th");
    if (!th || !document.getElementById("cs-files-table")?.contains(th)) return;
    const field = th.dataset.sort;
    if (!field) return;
    applySort(field, { toggle: true });
  });
}

async function checkAccess() {
  const res = await fetch("/api/apps/cloud-storage/access", {
    credentials: "same-origin",
  });
  if (res.status === 401) {
    redirectToLogin();
    return false;
  }
  const data = await res.json().catch(() => ({}));
  if (!data.allowed) {
    document.getElementById("cs-denied").hidden = false;
    return false;
  }
  document.getElementById("cs-app").hidden = false;
  return true;
}

async function refreshExternalShareIndex() {
  if (!canUseExternalSharePaths()) return;
  try {
    const data = await listMyExternalShares();
    externalShareByFolderPath.clear();
    for (const share of data.shares ?? []) {
      const folderPath = share.storage_path ?? share.folder_path;
      if (folderPath) externalShareByFolderPath.set(folderPath, share);
    }
  } catch {
    /* optional */
  }
}

/** 外部共有フォルダなら一覧・詳細用のフラグを付与 */
function enrichItemWithExternalShare(item) {
  if (!item || item.type !== "folder") return item;
  if (!externalShareByFolderPath.has(item.path)) return item;
  return { ...item, externalShare: true };
}

function isExternalShareFolderPath(path) {
  return Boolean(path && externalShareByFolderPath.has(path));
}

function openExternalShareFromToolbar() {
  if (!canUseExternalSharePaths()) {
    showToast("この場所では外部共有フォルダを作成できません", true);
    return;
  }
  const selected = getSelectedStorageItems();
  if (selected.length === 1 && selected[0].type === "folder") {
    openExternalShareDialog({ path: selected[0].path, existingFolder: true }).catch((err) =>
      showToast(err.message, true)
    );
    return;
  }
  if (selected.length > 1) {
    showToast("外部共有はフォルダを1つだけ選んでください", true);
    return;
  }
  openExternalShareDialog({ existingFolder: false }).catch((err) => showToast(err.message, true));
}

function rememberTreeFoldersForPath(dirPath, items) {
  const folders = items
    .filter((it) => it.type === "folder")
    .map((it) => ({ path: it.path, name: it.name }));
  treeFolderCache.set(dirPath, folders);
}

function getTreeChildFolders(parentPath) {
  if (parentPath === currentPath) {
    return listItems
      .filter((it) => it.type === "folder")
      .map((it) => ({ path: it.path, name: it.name }));
  }
  return treeFolderCache.get(parentPath) ?? [];
}

function treeFolderHasChildren(folderPath) {
  const kids = getTreeChildFolders(folderPath);
  if (kids.length > 0) return true;
  if (folderPath === currentPath) {
    return listItems.some((it) => it.type === "folder");
  }
  return !treeFolderCache.has(folderPath);
}

async function prefetchTreeFolders(dirPath) {
  if (!dirPath || treeFolderCache.has(dirPath) || dirPath === currentPath) return;
  try {
    const data = await apiRequest(buildListRequestPath(dirPath, 0));
    const items = data.items ?? [];
    rememberTreeFoldersForPath(dirPath, items);
  } catch {
    treeFolderCache.set(dirPath, []);
  }
}

function buildFolderSubtreeHtml(parentPath, depth) {
  let html = "";
  const children = getTreeChildFolders(parentPath);
  for (const folder of children) {
    const childPath = folder.path;
    const expanded = treeExpandedPaths.has(childPath);
    const externalShare = isExternalShareFolderPath(childPath);
    html += buildTreeNodeHtml({
      path: childPath,
      label: folder.name,
      icon: expanded ? "folderOpen" : "folder",
      depth,
      active: !isAlternateView() && currentPath === childPath,
      hasChildren: treeFolderHasChildren(childPath),
      expanded,
      externalShare,
      badge: externalShare ? "外部" : undefined,
    });
    if (expanded) {
      html += buildFolderSubtreeHtml(childPath, depth + 1);
    }
  }
  return html;
}

function recordPathHistory() {
  if (trashView || webSitesView || searchActive || !currentPath) {
    updateNavButtons();
    return;
  }
  if (skipPathHistoryPush) {
    skipPathHistoryPush = false;
    updateNavButtons();
    return;
  }
  const last = pathHistory[pathHistoryIndex];
  if (last === currentPath) {
    updateNavButtons();
    return;
  }
  pathHistory = pathHistory.slice(0, pathHistoryIndex + 1);
  pathHistory.push(currentPath);
  pathHistoryIndex = pathHistory.length - 1;
  updateNavButtons();
}

function updateNavButtons() {
  const parts = (currentPath ?? "").split("/").filter(Boolean);
  const canUp = parts.length > 2 && !trashView && !webSitesView && !searchActive;
  setNavButtons({
    canBack: pathHistoryIndex > 0,
    canForward: pathHistoryIndex < pathHistory.length - 1,
    canUp,
  });
}

function navigatePathHistory(delta) {
  const next = pathHistoryIndex + delta;
  if (next < 0 || next >= pathHistory.length) return;
  pathHistoryIndex = next;
  skipPathHistoryPush = true;
  trashView = false;
  webSitesView = false;
  searchActive = false;
  currentPath = pathHistory[next];
  selectedItems.clear();
  selectionAnchorIndex = -1;
  updateToolbarForView();
  refreshListing();
  renderRoots();
}

function navigateToParentFolder() {
  if (trashView || webSitesView || searchActive || !currentPath) return;
  const parts = currentPath.split("/").filter(Boolean);
  if (parts.length <= 2) return;
  parts.pop();
  currentPath = parts.join("/");
  selectedItems.clear();
  selectionAnchorIndex = -1;
  refreshListing();
  renderRoots();
}

function getCurrentFolderLabel() {
  if (trashView) return "ごみ箱";
  if (webSitesView) {
    if (currentWebSiteId) {
      const site = getWebSiteById(currentWebSiteId);
      return site?.title ?? "公開サイト";
    }
    return "公開サイト";
  }
  if (searchActive) return "検索結果";
  if (!currentPath) return "—";
  const parts = currentPath.split("/").filter(Boolean);
  return parts[parts.length - 1] ?? currentPath;
}

function syncExplorerChrome() {
  const nameEl = document.getElementById("cs-list-folder-name");
  const countEl = document.getElementById("cs-list-item-count");
  if (nameEl) nameEl.textContent = getCurrentFolderLabel();
  if (countEl) countEl.textContent = String(listItems.length);

  let selectedBytes = 0;
  for (const p of selectedItems) {
    const it = getItemByPath(p);
    if (it?.sizeBytes) selectedBytes += it.sizeBytes;
  }

  const quickQuery = document.getElementById("cs-search-quick")?.value ?? "";
  const freeBytes = Math.max(0, lastQuotaSnapshot.quota_bytes - lastQuotaSnapshot.used_bytes);
  updateStatusBar({
    total: listItems.length,
    selectedCount: selectedItems.size,
    selectedLabel: selectedBytes > 0 ? formatBytes(selectedBytes) : undefined,
    query: searchActive ? searchQuery : quickQuery,
    viewLabel: isIconViewMode() ? "大アイコン" : "詳細",
    freeLabel: lastQuotaSnapshot.quota_bytes > 0 ? formatBytes(freeBytes) : undefined,
  });

  syncCmdbarMode({
    trashView,
    webSitesView,
    selectionCount: selectedItems.size,
  });
  updateNavButtons();

  if (detailsPaneOpen) {
    if (selectedItems.size === 0) {
      updateDetailsPane({ empty: "項目を選ぶと、ここに詳細が表示されます" });
    } else if (selectedItems.size > 1) {
      updateDetailsPane({
        multi: { count: selectedItems.size, totalSizeLabel: selectedBytes > 0 ? formatBytes(selectedBytes) : undefined },
      });
    } else {
      const item = getItemByPath([...selectedItems][0]);
      if (item) bindSelectedItemDetailsPane(item);
    }
  }
  syncDetailsPaneChrome();

  decorateBreadcrumb();
}

function ensureTreeExpandedForPath(path) {
  if (!path) return;
  const parts = path.split("/").filter(Boolean);
  let acc = "";
  for (let i = 0; i < parts.length; i++) {
    acc = acc ? `${acc}/${parts[i]}` : parts[i];
    treeExpandedPaths.add(acc);
  }
}

function buildTreeNodeHtml({
  path,
  label,
  icon,
  depth,
  active,
  hasChildren,
  expanded,
  badge,
  externalShare = false,
  dataAttrs = "",
}) {
  const pad = 4 + depth * 13;
  const twisty = hasChildren
    ? `<span class="cs-node-twisty" data-tree-toggle="${escapeHtml(path)}" role="presentation">${iconHtml(expanded ? "chevronDown" : "chevronRight", "hub-icon hub-icon--sm")}</span>`
    : `<span class="cs-node-twisty-spacer" aria-hidden="true"></span>`;
  const badgeHtml = badge ? `<span class="cs-node-badge">${escapeHtml(badge)}</span>` : "";
  const externalClass = externalShare ? " cs-node--external-share" : "";
  return `<button type="button" class="cs-node${active ? " is-active" : ""}${externalClass}" style="padding-left:${pad}px" data-tree-path="${escapeHtml(path)}" ${dataAttrs} title="${escapeHtml(label)}">
    ${twisty}
    <span class="cs-node-icon">${iconHtml(icon, "hub-icon hub-icon--sm")}</span>
    <span class="cs-node-label">${escapeHtml(label)}</span>
    ${badgeHtml}
  </button>`;
}

function renderRoots() {
  const list = document.getElementById("cs-roots");
  if (!list) return;

  if (currentPath) ensureTreeExpandedForPath(currentPath);

  const groups = new Map();
  for (const root of roots) {
    const key = root.type === "user" ? "個人" : "グループ";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(root);
  }

  let html = "";
  for (const [badge, items] of groups) {
    html += `<div class="cs-tree-group">`;
    for (const root of items) {
      html += `<p class="cs-root-label"><span class="cs-root-type">${escapeHtml(badge)}</span><span class="cs-root-name">${escapeHtml(root.label)}</span></p>`;

      const rootActive =
        !isAlternateView() && (currentPath === root.path || currentPath.startsWith(`${root.path}/`));
      const rootExpanded = treeExpandedPaths.has(root.path) || rootActive;
      html += buildTreeNodeHtml({
        path: root.path,
        label: "マイファイル",
        icon: "harddrive",
        depth: 0,
        active: rootActive && !trashView && !webSitesView,
        hasChildren: true,
        expanded: rootExpanded,
        dataAttrs: `data-root-drive="1"`,
      });

      if (rootExpanded) {
        const underRoot = currentPath.startsWith(root.path);
        if (underRoot && !trashView && !webSitesView) {
          html += buildFolderSubtreeHtml(root.path, 1);
        }

        if (root.type === "user" && webPublishAccess) {
          html += buildTreeNodeHtml({
            path: `websites:${root.path}`,
            label: "公開サイト",
            icon: "globe",
            depth: 1,
            active: webSitesView && getRootPath(currentPath) === root.path,
            hasChildren: false,
            expanded: false,
            dataAttrs: `data-root-websites="${escapeHtml(root.path)}"`,
          });
        }

        html += buildTreeNodeHtml({
          path: `trash:${root.path}`,
          label: "ごみ箱",
          icon: "trash",
          depth: 1,
          active: trashView && getRootPath(currentPath) === root.path,
          hasChildren: false,
          expanded: false,
          dataAttrs: `data-root-trash="${escapeHtml(root.path)}"`,
        });
      }
    }
    html += `</div>`;
  }

  list.innerHTML = html;

  list.querySelectorAll("[data-tree-path][data-root-drive]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const dest = btn.dataset.treePath ?? "";
      if (await tryCompleteMovePickToPath(dest)) return;
      trashView = false;
      webSitesView = false;
      currentWebSiteId = null;
      webSiteDir = "";
      currentPath = dest;
      selectedItems.clear();
      selectionAnchorIndex = -1;
      updateToolbarForView();
      refreshListing();
      renderRoots();
      closeSidebarDrawer();
    });
  });

  list.querySelectorAll("[data-tree-path]:not([data-root-drive]):not([data-root-trash]):not([data-root-websites])").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const dest = btn.dataset.treePath ?? "";
      if (await tryCompleteMovePickToPath(dest)) return;
      trashView = false;
      webSitesView = false;
      currentWebSiteId = null;
      webSiteDir = "";
      currentPath = dest;
      selectedItems.clear();
      selectionAnchorIndex = -1;
      updateToolbarForView();
      refreshListing();
      renderRoots();
      closeSidebarDrawer();
    });
  });

  list.querySelectorAll("[data-root-trash]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      enterTrashView(btn.dataset.rootTrash);
      closeSidebarDrawer();
    });
  });

  list.querySelectorAll("[data-root-websites]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      enterWebSitesView(btn.dataset.rootWebsites);
      closeSidebarDrawer();
    });
  });

  list.querySelectorAll("[data-tree-toggle]").forEach((twisty) => {
    twisty.addEventListener("click", async (e) => {
      e.stopPropagation();
      const path = twisty.dataset.treeToggle;
      if (!path) return;
      const willExpand = !treeExpandedPaths.has(path);
      if (willExpand) {
        await prefetchTreeFolders(path);
        treeExpandedPaths.add(path);
      } else {
        treeExpandedPaths.delete(path);
      }
      renderRoots();
    });
  });
}

function renderBreadcrumb() {
  const el = document.getElementById("cs-breadcrumb");
  if (!el) return;

  if (trashView) {
    const rootPath = getRootPath(currentPath);
    const root = roots.find((r) => r.path === rootPath);
    const label = root?.label ?? rootPath;
    el.innerHTML = `<span class="cs-crumb is-current">ごみ箱 · ${escapeHtml(label)}</span>`;
    return;
  }

  if (webSitesView) {
    const rootPath = getRootPath(currentPath);
    const root = roots.find((r) => r.path === rootPath);
    const rootLabel = root?.label ?? rootPath;
    /** @type {Array<{ label: string; siteId: string | null; dir: string | null }>} */
    const crumbs = [{ label: `公開サイト · ${rootLabel}`, siteId: null, dir: null }];

    if (currentWebSiteId) {
      const site = getWebSiteById(currentWebSiteId);
      crumbs.push({
        label: site?.title ?? "サイト",
        siteId: currentWebSiteId,
        dir: "",
      });

      if (webSiteDir) {
        let acc = "";
        for (const part of webSiteDir.split("/").filter(Boolean)) {
          acc = acc ? `${acc}/${part}` : part;
          crumbs.push({
            label: part,
            siteId: currentWebSiteId,
            dir: acc,
          });
        }
      }
    }

    el.innerHTML = crumbs
      .map((crumb, idx) => {
        const isLast = idx === crumbs.length - 1;
        if (isLast) {
          return `<span class="cs-crumb is-current">${escapeHtml(crumb.label)}</span>`;
        }
        return `<button type="button" class="cs-crumb" data-site-id="${escapeHtml(crumb.siteId ?? "")}" data-dir="${escapeHtml(crumb.dir ?? "")}">${escapeHtml(crumb.label)}</button>`;
      })
      .join('<span class="cs-crumb-sep"></span>');

    el.querySelectorAll(".cs-crumb[data-site-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const siteId = btn.dataset.siteId || null;
        const dir = btn.dataset.dir ?? "";
        currentWebSiteId = siteId;
        webSiteDir = dir;
        selectedItems.clear();
        selectionAnchorIndex = -1;
        updateToolbarForView();
        refreshListing();
      });
    });
    return;
  }

  if (!currentPath) {
    el.innerHTML = "";
    return;
  }

  const parts = currentPath.split("/");
  const crumbs = [];
  let acc = "";

  for (let i = 0; i < parts.length; i++) {
    acc = acc ? `${acc}/${parts[i]}` : parts[i];
    const label = i === 0 ? (parts[0] === "u" ? "個人" : "グループ") : i === 1 ? parts[1] : parts[i];
    crumbs.push({ path: acc, label });
  }

  el.innerHTML = crumbs
    .map(
      (c, idx) =>
        `<button type="button" class="cs-crumb${idx === crumbs.length - 1 ? " is-current" : ""}" data-path="${escapeHtml(c.path)}">${escapeHtml(c.label)}</button>`
    )
    .join('<span class="cs-crumb-sep"></span>');

  el.querySelectorAll(".cs-crumb").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentPath = btn.dataset.path;
      selectedItems.clear();
      selectionAnchorIndex = -1;
      refreshListing();
      renderRoots();
    });
    if (canDragMove()) {
      bindStorageDropTarget(btn, btn.dataset.path);
    }
  });
}

function buildFileRowHtml(item) {
  const displayItem = enrichItemWithExternalShare(item);
  const selected = selectedItems.has(item.path);
  const locationCell = searchActive
    ? `<td class="cs-file-location" title="${escapeHtml(item.location ?? "/")}">${escapeHtml(item.location ?? "/")}</td>`
    : "";
  return `<tr class="cs-file-entry cs-file-row cs-file-row--appear${selected ? " is-selected" : ""}" data-path="${escapeHtml(item.path)}" data-type="${item.type}">
    <td><input type="checkbox" class="cs-select" ${selected ? "checked" : ""} aria-label="選択"></td>
    <td><span class="cs-file-name-cell">${renderFileTypeIcon(displayItem)}<span class="cs-file-name">${escapeHtml(item.name)}</span></span></td>
    ${locationCell}
    <td>${item.type === "folder" ? "—" : formatBytes(item.sizeBytes)}</td>
    <td>${formatDate(item.updatedAt)}</td>
    <td>${escapeHtml(item.updatedBy ?? "—")}</td>
  </tr>`;
}

function buildFileIconTileHtml(item) {
  const displayItem = enrichItemWithExternalShare(item);
  const selected = selectedItems.has(item.path);
  const locationMeta =
    searchActive && item.location
      ? `<p class="cs-icon-tile-meta" title="${escapeHtml(item.location)}">${escapeHtml(item.location)}</p>`
      : "";
  return `<div class="cs-file-entry cs-icon-tile cs-icon-tile--appear${selected ? " is-selected" : ""}" data-path="${escapeHtml(item.path)}" data-type="${item.type}" role="button" tabindex="0">
    <label class="cs-icon-tile-check">
      <input type="checkbox" class="cs-select" ${selected ? "checked" : ""} aria-label="${escapeHtml(item.name)} を選択">
    </label>
    <div class="cs-icon-tile-preview">${renderFileTypeIcon(displayItem)}</div>
    <p class="cs-icon-tile-name" title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</p>
    ${locationMeta}
  </div>`;
}

function bindFileEntryEvents(entry) {
  const item = getItemByPath(entry.dataset.path);

  entry.addEventListener("click", (e) => {
    if (e.target.closest(".cs-select, .cs-icon-tile-check")) return;
    if (suppressRowClick) return;

    handleItemSelection(entry.dataset.path, {
      shiftKey: e.shiftKey,
      ctrlKey: e.ctrlKey,
      metaKey: e.metaKey,
    });
  });

  const checkbox = entry.querySelector(".cs-select");
  checkbox?.addEventListener("click", (e) => {
    e.stopPropagation();
    const path = entry.dataset.path;
    const index = getItemIndex(path);

    if (e.shiftKey && selectionAnchorIndex >= 0) {
      e.preventDefault();
      selectRange(selectionAnchorIndex, index);
      return;
    }

    e.preventDefault();
    toggleItemSelection(path);
  });

  entry.addEventListener("dblclick", (e) => {
    const path = entry.dataset.path;
    const item = getItemByPath(path);
    if (!item) return;

    if (item.isTrash || trashView) return;
    if (item.isWebSite || webSitesView) {
      navigateWebSiteItem(item);
      return;
    }

    if (item.type === "folder") {
      void openFolderByPath(path);
      return;
    }

    if (canPreviewFile(item)) previewFile(item);
    else {
      runStorageDownload(item.path, item.name, item.sizeBytes).catch((err) => {
        showToast(err.message, true);
      });
    }
  });

  entry.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    if (e.target.closest(".cs-select")) return;
    e.preventDefault();
    const path = entry.dataset.path;
    const item = getItemByPath(path);
    if (!item || item.isTrash || trashView) return;
    if (item.isWebSite || webSitesView) {
      navigateWebSiteItem(item);
      return;
    }
    if (item.type === "folder") {
      void openFolderByPath(path);
      return;
    }
    if (canPreviewFile(item)) previewFile(item);
  });

  entry.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    const item = getItemByPath(entry.dataset.path);
    if (!item) return;

    if (!selectedItems.has(item.path)) {
      selectSingleItem(item.path);
      showContextMenu(e.clientX, e.clientY, item);
      return;
    }

    if (selectedItems.size > 1) {
      showMultiContextMenu(e.clientX, e.clientY);
      return;
    }

    showContextMenu(e.clientX, e.clientY, item);
  });

  if (item && canDragMove()) bindRowMoveDrag(entry, item);

  if (item?.type === "folder" && canDragMove()) {
    bindStorageDropTarget(entry, item.path);
  }
}

function getIconGrid() {
  return document.getElementById("cs-icon-grid");
}

function getFileListBody() {
  return document.getElementById("cs-files-body");
}

function clearFileListStatusRows() {
  getFileListBody()
    ?.querySelectorAll(".cs-list-status-row")
    .forEach((row) => row.remove());
  getIconGrid()
    ?.querySelectorAll(".cs-icon-grid-status")
    .forEach((node) => node.remove());
}

function setFileListLoading() {
  clearInactiveFileListRoot();

  if (isIconViewMode()) {
    const grid = getIconGrid();
    if (!grid) return;
    grid.innerHTML = `<p class="cs-icon-grid-status">読み込み中…</p>`;
    return;
  }

  const tbody = getFileListBody();
  if (!tbody) return;
  tbody.innerHTML =
    `<tr class="cs-list-status-row"><td colspan="${getTableColSpan()}" class="cs-empty">読み込み中…</td></tr>`;
}

function setFileListEmpty(message = "フォルダは空です") {
  if (isIconViewMode()) {
    const grid = getIconGrid();
    if (!grid) return;
    grid.innerHTML = `<p class="cs-icon-grid-status cs-empty">${escapeHtml(message)}</p>`;
    return;
  }

  const tbody = getFileListBody();
  if (!tbody) return;
  tbody.innerHTML = `<tr class="cs-list-status-row"><td colspan="${getTableColSpan()}" class="cs-empty">${escapeHtml(message)}</td></tr>`;
}

function setFileListLoadingMore(loaded, total) {
  clearFileListStatusRows();
  if (isIconViewMode()) {
    getIconGrid()?.insertAdjacentHTML(
      "beforeend",
      `<p class="cs-icon-grid-status" id="cs-list-loading-more">さらに読み込み中… (${loaded}/${total})</p>`
    );
    return;
  }

  const tbody = getFileListBody();
  if (!tbody) return;
  tbody.insertAdjacentHTML(
    "beforeend",
    `<tr class="cs-list-status-row" id="cs-list-loading-more"><td colspan="${getTableColSpan()}" class="cs-empty">さらに読み込み中… (${loaded}/${total})</td></tr>`
  );
}

function getThumbnailOptions() {
  return isIconViewMode()
    ? { maxEdge: ICON_THUMB_MAX_EDGE }
    : { maxEdge: THUMB_MAX_EDGE };
}

function enqueueFolderThumbnails(items, generation) {
  if (searchActive) return;
  const folders = items.filter((item) => item.type === "folder");
  if (folders.length === 0) return;
  scheduleFolderThumbnails(folders, generation, getThumbnailOptions());
}

function enqueueFileThumbnails(items, generation) {
  if (searchActive) return;
  scheduleFileThumbnails(items, generation, getThumbnailOptions());
}

function enqueueListThumbnails(items, generation) {
  enqueueFolderThumbnails(items, generation);
  enqueueFileThumbnails(items, generation);
}

function appendFileListRows(items) {
  if (items.length === 0) return;

  clearFileListStatusRows();

  if (isIconViewMode()) {
    const grid = getIconGrid();
    if (!grid) return;
    const template = document.createElement("template");
    template.innerHTML = items.map((item) => buildFileIconTileHtml(item)).join("");
    grid.append(...template.content.children);
    grid.querySelectorAll(".cs-icon-tile--appear").forEach((tile) => {
      tile.classList.remove("cs-icon-tile--appear");
      bindFileEntryEvents(tile);
    });
  } else {
    const tbody = getFileListBody();
    if (!tbody) return;
    const fragment = document.createDocumentFragment();
    const template = document.createElement("template");
    template.innerHTML = items.map((item) => buildFileRowHtml(item)).join("");
    fragment.append(...template.content.children);
    tbody.append(...fragment.children);
    tbody.querySelectorAll(".cs-file-row--appear").forEach((row) => {
      row.classList.remove("cs-file-row--appear");
      bindFileEntryEvents(row);
    });
  }

  enqueueListThumbnails(items, listLoadGeneration);
  syncEntryDragState();
  downloadProgress.syncAll();
}

function renderFileList() {
  clearInactiveFileListRoot();

  if (listItems.length === 0) {
    setFileListEmpty();
    return;
  }

  if (isIconViewMode()) {
    const grid = getIconGrid();
    if (!grid) return;
    grid.innerHTML = listItems.map((item) => buildFileIconTileHtml(item)).join("");
    grid.querySelectorAll(".cs-icon-tile").forEach((tile) => {
      tile.classList.remove("cs-icon-tile--appear");
      bindFileEntryEvents(tile);
    });
  } else {
    const tbody = getFileListBody();
    if (!tbody) return;
    tbody.innerHTML = listItems.map((item) => buildFileRowHtml(item)).join("");
    tbody.querySelectorAll(".cs-file-row").forEach((row) => {
      row.classList.remove("cs-file-row--appear");
      bindFileEntryEvents(row);
    });
  }

  enqueueListThumbnails(listItems, listLoadGeneration);
  syncEntryDragState();
  downloadProgress.syncAll();
}

async function loadQuota() {
  if (!currentPath || trashView) return;
  try {
    const data = await apiRequest(`quota?path=${encodeURIComponent(currentPath)}`);
    const bar = document.getElementById("cs-quota-bar");
    const label = document.getElementById("cs-quota-label");
    lastQuotaSnapshot = {
      used_bytes: data.used_bytes ?? 0,
      quota_bytes: data.quota_bytes ?? 0,
    };
    applyQuotaBar(bar, data.used_bytes, data.quota_bytes);
    if (label) {
      const hasBreakdown =
        typeof data.personal_used_bytes === "number" &&
        typeof data.website_used_bytes === "number";
      label.textContent = hasBreakdown
        ? `${formatBytes(data.used_bytes)} / ${formatBytes(data.quota_bytes)}（個人 ${formatBytes(data.personal_used_bytes)} + 公開 ${formatBytes(data.website_used_bytes)}）`
        : `${formatBytes(data.used_bytes)} / ${formatBytes(data.quota_bytes)}`;
    }
    syncExplorerChrome();
  } catch {
    /* ignore */
  }
}

function renderWebSitesTableHeader() {
  const thead = document.querySelector("#cs-files-table thead tr");
  if (!thead) return;
  if (!currentWebSiteId) {
    thead.innerHTML = `
      <th scope="col" aria-label="選択"></th>
      <th scope="col">名前</th>
      <th scope="col">使用量</th>
      <th scope="col">更新日時</th>
      <th scope="col">公開URL</th>
      <th scope="col">index.html</th>`;
    return;
  }
  thead.innerHTML = `
    <th scope="col" aria-label="選択"></th>
    <th scope="col">名前</th>
    <th scope="col">サイズ</th>
    <th scope="col">更新日時</th>
    <th scope="col">種類</th>
    <th scope="col">—</th>`;
}

function buildWebSiteRowHtml(item) {
  const selected = selectedItems.has(item.path);
  if (item.isWebSiteRoot) {
    const publicUrl = item.webSiteMeta?.public_url ?? "—";
    const hasIndex = item.webSiteMeta?.has_index ? "あり" : "なし";
    return `<tr class="cs-file-entry cs-file-row cs-file-row--appear${selected ? " is-selected" : ""}" data-path="${escapeHtml(item.path)}" data-type="${item.type}">
    <td><input type="checkbox" class="cs-select" ${selected ? "checked" : ""} aria-label="選択"></td>
    <td><span class="cs-file-name-cell">${renderFileTypeIcon(item)}<span class="cs-file-name">${escapeHtml(item.name)}</span></span></td>
    <td>${formatBytes(item.sizeBytes ?? 0)}</td>
    <td>${formatDate(item.updatedAt)}</td>
    <td>${escapeHtml(publicUrl)}</td>
    <td>${hasIndex}</td>
  </tr>`;
  }

  return `<tr class="cs-file-entry cs-file-row cs-file-row--appear${selected ? " is-selected" : ""}" data-path="${escapeHtml(item.path)}" data-type="${item.type}">
    <td><input type="checkbox" class="cs-select" ${selected ? "checked" : ""} aria-label="選択"></td>
    <td><span class="cs-file-name-cell">${renderFileTypeIcon(item)}<span class="cs-file-name">${escapeHtml(item.name)}</span></span></td>
    <td>${item.type === "folder" ? "—" : formatBytes(item.sizeBytes ?? 0)}</td>
    <td>${item.updatedAt ? formatDate(item.updatedAt) : "—"}</td>
    <td>${item.type === "folder" ? "フォルダ" : "ファイル"}</td>
    <td>—</td>
  </tr>`;
}

function renderWebSitesFileList() {
  const tbody = getFileListBody();
  renderWebSitesTableHeader();
  if (!tbody) return;
  if (listItems.length === 0) {
    const emptyLabel = currentWebSiteId ? "ファイルがありません" : "公開サイトがありません";
    setFileListEmpty(emptyLabel);
    return;
  }

  tbody.innerHTML = listItems.map((item) => buildWebSiteRowHtml(item)).join("");
  tbody.querySelectorAll(".cs-file-row").forEach((row) => {
    row.classList.remove("cs-file-row--appear");
    bindFileEntryEvents(row);
  });
}

async function loadWebSites() {
  if (!currentPath) return;

  const generation = ++listLoadGeneration;
  listItems = [];
  renderBreadcrumb();
  setFileListLoading();
  setLoading(true);

  try {
    const data = await webPublishApi("sites");
    if (generation !== listLoadGeneration || !webSitesView || currentWebSiteId) return;

    webSitesCache = data.sites ?? [];
    listItems = webSitesCache.map((site) => ({
      path: `wsp:${site.id}`,
      name: site.title,
      type: "folder",
      sizeBytes: site.used_bytes ?? 0,
      updatedAt: site.updated_at,
      isWebSite: true,
      isWebSiteRoot: true,
      webSiteMeta: site,
    }));

    if (listItems.length === 0) {
      setFileListEmpty("公開サイトがありません");
    } else {
      setLoading(false);
      renderWebSitesFileList();
    }
    if (generation === listLoadGeneration) {
      await loadQuota();
    }
  } catch (err) {
    if (generation === listLoadGeneration) {
      showToast(err.message, true);
      setFileListEmpty("公開サイトの読み込みに失敗しました");
    }
  } finally {
    if (generation === listLoadGeneration) {
      setLoading(false);
      clearFileListStatusRows();
    }
  }
}

async function loadWebSiteFiles() {
  if (!currentPath || !currentWebSiteId) return;

  const generation = ++listLoadGeneration;
  const siteId = currentWebSiteId;
  const dirSnapshot = webSiteDir;

  listItems = [];
  renderBreadcrumb();
  setFileListLoading();
  setLoading(true);

  try {
    const data = await webPublishApi(`sites/${encodeURIComponent(siteId)}/files`);
    if (
      generation !== listLoadGeneration ||
      !webSitesView ||
      currentWebSiteId !== siteId ||
      webSiteDir !== dirSnapshot
    ) {
      return;
    }

    const files = data.files ?? [];
    const { folders, files: fileEntries } = buildWebSiteDirListing(files, webSiteDir);

    listItems = [
      ...folders.map((name) => {
        const relPath = joinWebSiteDir(webSiteDir, name);
        return {
          path: `wsp:${siteId}/${relPath}`,
          name,
          type: "folder",
          isWebSite: true,
          webSiteId: siteId,
        };
      }),
      ...fileEntries.map((file) => ({
        path: `wsp:${siteId}/${file.path}`,
        name: file.name,
        type: "file",
        sizeBytes: file.size ?? 0,
        updatedAt: file.updated,
        isWebSite: true,
        webSiteId: siteId,
        webSiteFilePath: file.path,
      })),
    ];

    if (listItems.length === 0) {
      setFileListEmpty("ファイルがありません");
    } else {
      setLoading(false);
      renderWebSitesFileList();
    }
    if (generation === listLoadGeneration) {
      await loadQuota();
    }
  } catch (err) {
    if (generation === listLoadGeneration) {
      showToast(err.message, true);
      setFileListEmpty("ファイルの読み込みに失敗しました");
    }
  } finally {
    if (generation === listLoadGeneration) {
      setLoading(false);
      clearFileListStatusRows();
    }
  }
}

async function loadTrash() {
  if (!currentPath) return;

  const generation = ++listLoadGeneration;
  const rootPath = getRootPath(currentPath);

  listItems = [];
  renderBreadcrumb();
  setFileListLoading();
  setLoading(true);

  try {
    const data = await apiRequest(`trash/list?path=${encodeURIComponent(rootPath)}`);
    if (generation !== listLoadGeneration || !trashView) return;

    trashQuota = {
      totalBytes: data.totalBytes ?? 0,
      quotaBytes: data.quotaBytes ?? trashQuota.quotaBytes,
    };
    updateTrashStatus();

    listItems = (data.items ?? []).map((item) => ({
      id: item.id,
      path: `trash:${item.id}`,
      name: item.originalName,
      type: item.itemType,
      sizeBytes: item.sizeBytes,
      deletedAt: item.deletedAt,
      daysRemaining: item.daysRemaining,
      originalLogicalPath: item.originalLogicalPath,
      isTrash: true,
    }));

    if (listItems.length === 0) {
      setFileListEmpty("ごみ箱は空です");
    } else {
      setLoading(false);
      renderTrashFileList();
    }
  } catch (err) {
    if (generation === listLoadGeneration) {
      showToast(err.message, true);
      setFileListEmpty("ごみ箱の読み込みに失敗しました");
    }
  } finally {
    if (generation === listLoadGeneration) {
      setLoading(false);
      clearFileListStatusRows();
    }
  }
}

function buildTrashRowHtml(item) {
  const selected = selectedItems.has(item.path);
  return `<tr class="cs-file-entry cs-file-row cs-file-row--appear${selected ? " is-selected" : ""}" data-path="${escapeHtml(item.path)}" data-type="${item.type}">
    <td><input type="checkbox" class="cs-select" ${selected ? "checked" : ""} aria-label="選択"></td>
    <td><span class="cs-file-name-cell">${renderFileTypeIcon(item)}<span class="cs-file-name">${escapeHtml(item.name)}</span></span></td>
    <td>${item.type === "folder" ? "—" : formatBytes(item.sizeBytes)}</td>
    <td>${formatDate(item.deletedAt)}</td>
    <td>${item.daysRemaining}日</td>
    <td title="${escapeHtml(item.originalLogicalPath)}">${escapeHtml(item.originalLogicalPath)}</td>
  </tr>`;
}

function renderTrashFileList() {
  const tbody = getFileListBody();
  const thead = document.querySelector("#cs-files-table thead tr");
  if (thead) {
    thead.innerHTML = `
      <th scope="col" aria-label="選択"></th>
      <th scope="col">名前</th>
      <th scope="col">サイズ</th>
      <th scope="col">削除日時</th>
      <th scope="col">残り日数</th>
      <th scope="col">元の場所</th>`;
  }

  if (!tbody) return;
  if (listItems.length === 0) {
    setFileListEmpty("ごみ箱は空です");
    return;
  }

  tbody.innerHTML = listItems.map((item) => buildTrashRowHtml(item)).join("");
  tbody.querySelectorAll(".cs-file-row").forEach((row) => {
    row.classList.remove("cs-file-row--appear");
    bindFileEntryEvents(row);
  });
}

async function handleTrashRestore(explicitItems = null) {
  const items = (explicitItems ?? getSelectedItems()).filter((item) => item.isTrash);
  if (items.length === 0) {
    showToast("復元する項目を選択してください", true);
    return;
  }
  if (!confirm(`${items.length} 件を復元しますか？`)) return;

  let renamedCount = 0;
  for (const item of items) {
    try {
      const result = await apiRequest("trash/restore", {
        method: "POST",
        body: JSON.stringify({ id: item.id }),
      });
      if (result.renamed) renamedCount += 1;
    } catch (err) {
      showToast(err.message, true);
      await loadTrash();
      return;
    }
  }

  selectedItems.clear();
  if (renamedCount > 0) {
    showToast(`${items.length} 件を復元しました（${renamedCount} 件は同名のため (1) 等を付与）`);
  } else {
    showToast(`${items.length} 件を復元しました`);
  }
  await loadTrash();
}

async function handleTrashPurge(explicitItems = null) {
  const items = (explicitItems ?? getSelectedItems()).filter((item) => item.isTrash);
  if (items.length === 0) {
    showToast("完全削除する項目を選択してください", true);
    return;
  }
  if (!confirm(`${items.length} 件を完全に削除しますか？この操作は取り消せません。`)) return;

  for (const item of items) {
    try {
      await apiRequest("trash/purge", {
        method: "DELETE",
        body: JSON.stringify({ id: item.id }),
      });
    } catch (err) {
      showToast(err.message, true);
      await loadTrash();
      return;
    }
  }

  selectedItems.clear();
  showToast("完全に削除しました");
  await loadTrash();
  await loadQuota();
}

async function handleTrashEmpty() {
  const rootPath = getRootPath(currentPath);
  if (!confirm("ごみ箱を空にしますか？すべての項目が完全に削除されます。")) return;

  try {
    const result = await apiRequest("trash/empty", {
      method: "DELETE",
      body: JSON.stringify({ path: rootPath }),
    });
    selectedItems.clear();
    showToast(`${result.purgedCount ?? 0} 件を完全に削除しました`);
    await loadTrash();
    await loadQuota();
  } catch (err) {
    showToast(err.message, true);
  }
}

function restoreExplorerTableHeader() {
  const thead = document.querySelector("#cs-files-table thead tr");
  if (!thead) return;
  thead.innerHTML = `
    <th scope="col" aria-label="選択"></th>
    <th scope="col" class="cs-sortable-th" data-sort="name">名前 <span class="cs-sort-indicator" aria-hidden="true"></span></th>
    <th scope="col" class="cs-search-location-th" id="cs-search-location-th" hidden>場所</th>
    <th scope="col" class="cs-sortable-th" data-sort="size">サイズ <span class="cs-sort-indicator" aria-hidden="true"></span></th>
    <th scope="col" class="cs-sortable-th" data-sort="updatedAt">更新日時 <span class="cs-sort-indicator" aria-hidden="true"></span></th>
    <th scope="col" class="cs-sortable-th" data-sort="updatedBy">更新者 <span class="cs-sort-indicator" aria-hidden="true"></span></th>`;
  updateSortUi();
  updateSearchUi();
}

async function loadDirectory() {
  if (!currentPath) return;

  syncViewModeForCurrentPath();
  restoreExplorerTableHeader();

  const generation = ++listLoadGeneration;
  resetThumbnailLoads(generation);
  const pathSnapshot = currentPath;

  listItems = [];
  directoryManifestLoaded = false;
  renderBreadcrumb();
  setFileListLoading();
  setLoading(true);

  try {
    const data = await apiRequest(
      `manifest?path=${encodeURIComponent(pathSnapshot)}`
    );

    if (generation !== listLoadGeneration || currentPath !== pathSnapshot) return;

    const rawItems = data.items ?? [];
    listItems = sortStorageListItems(rawItems, sortField, sortOrder);
    directoryManifestLoaded = true;
    setLoading(false);

    if (listItems.length === 0) {
      setFileListEmpty();
    } else {
      clearInactiveFileListRoot();
      renderFileList();
    }

    if (generation === listLoadGeneration) {
      await loadQuota();
    }
  } catch (err) {
    if (generation === listLoadGeneration) {
      showToast(err.message, true);
      setFileListEmpty("読み込みに失敗しました");
      directoryManifestLoaded = false;
    }
  } finally {
    if (generation === listLoadGeneration) {
      rememberTreeFoldersForPath(pathSnapshot, listItems);
      const driveRoot = getRootPath(pathSnapshot);
      if (driveRoot && driveRoot !== pathSnapshot && !treeFolderCache.has(driveRoot)) {
        void prefetchTreeFolders(driveRoot).then(() => {
          if (generation === listLoadGeneration && currentPath === pathSnapshot) renderRoots();
        });
      }
      setLoading(false);
      clearFileListStatusRows();
      syncExplorerChrome();
      renderRoots();
    }
  }
}

async function loadRoots() {
  const data = await apiRequest("roots");
  roots = data.roots ?? [];

  // ?path= / ?file= ディープリンク（Runa・プロジェクト管理などから）
  const deepLinkParams = new URLSearchParams(location.search);
  if (!currentPath) {
    const initialPath = deepLinkParams.get("path")?.trim() ?? "";
    if (initialPath) {
      const rootOfInitial = getRootPath(initialPath);
      const allowed = roots.some((r) => r.path === rootOfInitial || initialPath === r.path);
      if (allowed) {
        currentPath = initialPath;
      }
    }
  }

  const deepLinkFile = deepLinkParams.get("file")?.trim() ?? "";
  if (deepLinkFile) {
    pendingDeepLinkFile = deepLinkFile;
    if (!currentPath) {
      const parts = deepLinkFile.split("/").filter(Boolean);
      if (parts.length > 1) {
        const parent = parts.slice(0, -1).join("/");
        const rootOfParent = getRootPath(parent);
        const allowed = roots.some((r) => r.path === rootOfParent || parent === r.path);
        if (allowed) {
          currentPath = parent;
        }
      }
    }
  }

  if (!currentPath && roots.length > 0) {
    currentPath = roots[0].path;
  }
  syncViewModeForCurrentPath();
  renderRoots();
  await loadDirectory();

  if (pendingDeepLinkFile) {
    const targetFile = pendingDeepLinkFile;
    pendingDeepLinkFile = null;
    focusFileFromDeepLink(targetFile);
  }
}

async function handleDownloadSelected() {
  const items = getSelectedItems();
  if (items.length === 0) {
    showToast("ダウンロードする項目を選択してください", true);
    return;
  }

  if (isWebSiteFileView() && currentWebSiteId) {
    try {
      const files = await listWebSiteFiles(currentWebSiteId);
      const relPaths = items.map((item) => getWebSiteRelPath(item)).filter(Boolean);
      const filePaths = expandWebSitePathsToFiles(relPaths, files).filter((p) =>
        files.some((f) => f.path === p)
      );
      for (const path of filePaths) {
        downloadWebSiteFile(currentWebSiteId, path);
      }
      if (filePaths.length > 0) {
        showToast(`${filePaths.length} 件のダウンロードを開始しました`);
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : "ダウンロードに失敗しました", true);
    }
    return;
  }

  try {
    showToast("ダウンロードを開始します…");
    const result = await downloadItems(items, {
      ...downloadProgress.hooks(),
    });
    if (result.mode === "zip") {
      showToast(`${result.count} 件を ZIP でダウンロードしました`);
    } else if (result.mode === "single") {
      showToast("ダウンロードを開始しました");
    } else {
      showToast(`${result.count} 件のダウンロードを開始しました`);
    }
  } catch (err) {
    showToast(err.message, true);
  }
}

async function downloadFile(path) {
  const item = getItemByPath(path);
  const name = path.split("/").pop() ?? "download";
  try {
    await runStorageDownload(path, name, item?.sizeBytes);
  } catch (err) {
    showToast(err.message, true);
  }
}

async function handleUpload(files) {
  if (files.length === 0) return;
  if (isWebSiteFileView()) {
    await handleWebSiteUpload(files);
    return;
  }
  if (!currentPath) return;

  let failed = 0;
  const total = files.length;
  const folderMode = isFolderUpload(files);

  uploadProgress.start(files);
  showToast(`${total} 件をアップロード中…`);

  await uploadFiles(currentPath, files, {
    onBatchStart(info) {
      uploadProgress.setBatch(info);
    },
    onFileStart(file, init) {
      uploadProgress.fileStarted(file, init);
    },
    onFileProgress(file, detail) {
      uploadProgress.fileProgress(file, detail);
    },
    onFileComplete(file, outcome) {
      uploadProgress.fileComplete(file, outcome);
      if (outcome.ok) {
        if (!folderMode) {
          showToast(`${file.name} をアップロードしました`);
        }
      } else {
        failed += 1;
        if (!folderMode) {
          showToast(outcome.error?.message ?? `${file.name} のアップロードに失敗しました`, true);
        }
      }
    },
  });

  uploadProgress.finish();
  if (folderMode) {
    if (failed === 0) {
      showToast(`${total} 件のアップロードが完了しました`);
    } else {
      showToast(`${total - failed} 件成功、${failed} 件失敗`, failed > 0);
    }
  }
  await refreshListing();
}

async function handleMkdir() {
  const name = prompt("新しいフォルダ名");
  if (!name?.trim() || !currentPath) return;
  try {
    await apiRequest("mkdir", {
      method: "POST",
      body: JSON.stringify({ path: currentPath, name: name.trim() }),
    });
    showToast("フォルダを作成しました");
    await refreshListing();
  } catch (err) {
    showToast(err.message, true);
  }
}

async function handleRename() {
  if (selectedItems.size !== 1) {
    showToast("リネームする項目を1つ選択してください", true);
    return;
  }
  const path = [...selectedItems][0];
  const item = getItemByPath(path);
  if (!item) return;
  if (isWebSiteFileView()) {
    await renameWebSiteItem(item);
    return;
  }
  await renameItem(item);
}

/** キューから最大 concurrency 件まで並列実行 */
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

/** 選択中のファイル項目のみ取得 */
function getSelectedFileItems() {
  return [...selectedItems]
    .map((path) => getItemByPath(path))
    .filter((item) => item && item.type !== "folder");
}

let shareDialogFiles = [];
/** @type {{ mode: "create" | "manage"; path: string; folderName?: string; shareId?: string }} */
let externalShareDialogState = { mode: "create", path: "" };

function canUseExternalSharePaths() {
  if (trashView || webSitesView) return false;
  const parts = (currentPath ?? "").split("/").filter(Boolean);
  return parts[0] === "u" || parts[0] === "g";
}

function closeShareDialog() {
  document.getElementById("cs-share-dialog")?.close();
  shareDialogFiles = [];
}

function renderShareDialogForm(files) {
  const body = document.getElementById("cs-share-dialog-body");
  const footer = document.getElementById("cs-share-dialog-footer");
  const title = document.getElementById("cs-share-dialog-title");
  if (!body || !footer || !title) return;

  title.textContent = "共有リンクを作成";
  footer.innerHTML = `
    <button type="button" class="cs-btn" id="cs-share-dialog-cancel">キャンセル</button>
    <button type="button" class="cs-btn cs-btn-primary" id="cs-share-dialog-create">リンクを作成</button>
  `;

  body.innerHTML = `
    <p class="cs-share-dialog-lead">${files.length} 件のファイルを共有します。リンクは ScienceHUB アカウントなしで開けます。</p>
    <ul class="cs-share-file-list">
      ${files
        .map(
          (file) => `<li class="cs-share-file-item">
            <span class="cs-share-file-name">${escapeHtml(file.name)}</span>
            <span class="cs-share-file-size">${escapeHtml(formatBytes(file.sizeBytes))}</span>
          </li>`
        )
        .join("")}
    </ul>
    <label class="cs-share-limit-label" for="cs-share-max-downloads">ダウンロード回数上限</label>
    <div class="cs-share-limit-control">
      <input
        type="range"
        id="cs-share-max-downloads"
        class="cs-share-limit-slider"
        min="1"
        max="1000"
        step="1"
        value="10"
        aria-valuemin="1"
        aria-valuemax="1000"
        aria-valuenow="10"
      >
      <output class="cs-share-limit-value" id="cs-share-max-downloads-value" for="cs-share-max-downloads">10 回</output>
    </div>
    <p class="cs-share-limit-note">1〜1000 回（デフォルト 10 回）</p>
  `;

  const slider = document.getElementById("cs-share-max-downloads");
  const valueEl = document.getElementById("cs-share-max-downloads-value");
  const syncShareLimitValue = () => {
    if (!slider || !valueEl) return;
    valueEl.textContent = `${slider.value} 回`;
    slider.setAttribute("aria-valuenow", slider.value);
  };
  slider?.addEventListener("input", syncShareLimitValue);
  syncShareLimitValue();

  document.getElementById("cs-share-dialog-cancel")?.addEventListener("click", closeShareDialog);
  document.getElementById("cs-share-dialog-create")?.addEventListener("click", () => {
    handleShareCreate().catch((err) => showToast(err.message, true));
  });
}

function renderShareDialogResult(result) {
  const body = document.getElementById("cs-share-dialog-body");
  const footer = document.getElementById("cs-share-dialog-footer");
  const title = document.getElementById("cs-share-dialog-title");
  if (!body || !footer || !title) return;

  title.textContent = "共有リンクを作成しました";
  footer.innerHTML = `
    <button type="button" class="cs-btn cs-btn-primary" id="cs-share-dialog-done">閉じる</button>
  `;

  body.innerHTML = `
    <p class="cs-share-dialog-lead">以下のリンクを共有してください。残りダウンロード回数は ${escapeHtml(String(result.max_downloads))} 回です。</p>
    <div class="cs-share-result-row">
      <input type="text" class="cs-share-result-input" id="cs-share-result-url" readonly value="${escapeHtml(result.url)}">
      <button type="button" class="cs-btn" id="cs-share-copy-btn">コピー</button>
    </div>
  `;

  document.getElementById("cs-share-dialog-done")?.addEventListener("click", closeShareDialog);
  document.getElementById("cs-share-copy-btn")?.addEventListener("click", async () => {
    const input = document.getElementById("cs-share-result-url");
    if (!input) return;
    try {
      await navigator.clipboard.writeText(input.value);
      showToast("リンクをコピーしました");
    } catch {
      input.select();
      document.execCommand("copy");
      showToast("リンクをコピーしました");
    }
  });
}

function openShareDialog(files) {
  const dialog = document.getElementById("cs-share-dialog");
  if (!dialog || files.length === 0) {
    showToast("共有するファイルを選択してください", true);
    return;
  }

  shareDialogFiles = files;
  renderShareDialogForm(files);
  if (!dialog.open) dialog.showModal();
}

async function handleShareCreate() {
  if (shareDialogFiles.length === 0) {
    showToast("共有するファイルがありません", true);
    return;
  }

  const input = document.getElementById("cs-share-max-downloads");
  const createBtn = document.getElementById("cs-share-dialog-create");
  const maxDownloads = Number(input?.value ?? 10);

  if (!Number.isFinite(maxDownloads) || maxDownloads < 1 || maxDownloads > 1000) {
    showToast("ダウンロード回数は 1〜1000 の範囲で指定してください", true);
    return;
  }

  if (createBtn) {
    createBtn.disabled = true;
    createBtn.textContent = "作成中…";
  }

  try {
    const result = await createShareLink(
      shareDialogFiles.map((file) => file.path),
      maxDownloads
    );
    renderShareDialogResult(result);
    showToast("共有リンクを作成しました");
  } finally {
    if (createBtn) {
      createBtn.disabled = false;
      createBtn.textContent = "リンクを作成";
    }
  }
}

function closeExternalShareDialog() {
  document.getElementById("cs-external-share-dialog")?.close();
}

function gbToBytes(gb) {
  return Math.floor(Number(gb) * 1024 ** 3);
}

function bytesToGbLabel(bytes) {
  return `${(Number(bytes) / 1024 ** 3).toFixed(2)} GB`;
}

async function openExternalShareDialog(options = {}) {
  const dialog = document.getElementById("cs-external-share-dialog");
  if (!dialog || !canUseExternalSharePaths()) {
    showToast("この場所では外部共有フォルダを作成できません", true);
    return;
  }

  const existingFolder = Boolean(options.existingFolder);
  const targetPath = options.path?.trim() || currentPath;
  externalShareDialogState = {
    mode: options.manageShareId ? "manage" : "create",
    path: targetPath,
    folderName: options.folderName,
    shareId: options.manageShareId,
  };

  let quotaData = { used_bytes: 0, quota_bytes: 50 * 1024 ** 3 };
  try {
    quotaData = await apiRequest(`quota?path=${encodeURIComponent(getRootPath(targetPath))}`);
  } catch {
    /* ルートクォータ取得失敗時はデフォルト */
  }

  const availableBytes = Math.max(
    0,
    (quotaData.quota_bytes ?? 0) - (quotaData.used_bytes ?? 0)
  );
  const defaultGb = Math.min(
    10,
    Math.max(1, Math.floor(availableBytes / 1024 ** 3))
  );
  const maxGb = Math.max(1, Math.floor(availableBytes / 1024 ** 3));

  let activeShare = null;
  try {
    const mine = await listMyExternalShares(targetPath);
    activeShare =
      (mine.shares ?? []).find((s) => s.storage_path === targetPath) ?? null;
  } catch {
    /* ignore */
  }

  const body = document.getElementById("cs-external-share-dialog-body");
  const footer = document.getElementById("cs-external-share-dialog-footer");
  const title = document.getElementById("cs-external-share-dialog-title");
  if (!body || !footer || !title) return;

  if (activeShare) {
    externalShareDialogState = {
      mode: "manage",
      path: activeShare.storage_path,
      shareId: activeShare.id,
    };
    title.textContent = "外部共有フォルダの管理";
    footer.innerHTML = `
      <button type="button" class="cs-btn" id="cs-external-share-dialog-cancel">閉じる</button>
      <button type="button" class="cs-btn cs-btn-danger" id="cs-external-share-revoke">無効化</button>
      <button type="button" class="cs-btn cs-btn-primary" id="cs-external-share-dialog-submit">容量を更新</button>
    `;
    const usedGb = (activeShare.used_bytes / 1024 ** 3).toFixed(2);
    const shareGb = Math.max(
      Number(usedGb),
      activeShare.quota_bytes / 1024 ** 3
    );
    body.innerHTML = `
      <p class="cs-share-dialog-lead">匿名の利用者はリンクからファイルの一覧・ダウンロード・アップロードができます。</p>
      <div class="cs-share-result-row">
        <input type="text" class="cs-share-result-input" id="cs-external-share-url" readonly value="">
        <button type="button" class="cs-btn" id="cs-external-share-copy">コピー</button>
      </div>
      <p class="cs-share-limit-note">使用量 ${escapeHtml(formatBytes(activeShare.used_bytes))} / ${escapeHtml(formatBytes(activeShare.quota_bytes))}</p>
      <label class="cs-share-limit-label" for="cs-external-share-gb">割り当て容量 (GB)</label>
      <div class="cs-share-limit-control">
        <input type="range" id="cs-external-share-gb" min="${usedGb}" max="${Math.max(maxGb, shareGb)}" step="0.5" value="${shareGb}">
        <output class="cs-share-limit-value" id="cs-external-share-gb-value"></output>
      </div>
    `;
    const origin = window.location.origin;
    const urlInput = document.getElementById("cs-external-share-url");
    if (urlInput) {
      urlInput.value = `${origin}/external-share/?t=${encodeURIComponent(activeShare.token)}`;
    }
  } else {
    title.textContent = existingFolder
      ? "このフォルダを外部共有"
      : "外部共有フォルダを作成";
    footer.innerHTML = `
      <button type="button" class="cs-btn" id="cs-external-share-dialog-cancel">キャンセル</button>
      <button type="button" class="cs-btn cs-btn-primary" id="cs-external-share-dialog-submit">作成</button>
    `;
    const folderField = existingFolder
      ? `<p class="cs-share-dialog-lead">フォルダ <strong>${escapeHtml(targetPath.split("/").pop() ?? "")}</strong> を共有します（空のフォルダのみ）。</p>`
      : `
      <label class="cs-share-limit-label" for="cs-external-share-name">フォルダ名</label>
      <input type="text" class="cs-input" id="cs-external-share-name" placeholder="提出用" required>
      <p class="cs-share-limit-note">現在の場所（${escapeHtml(currentPath || targetPath)}）に作成します。</p>`;
    body.innerHTML = `
      ${folderField}
      <p class="cs-share-dialog-lead">リンクを知っている人は ScienceHUB ログインなしでアップロードできます。</p>
      <label class="cs-share-limit-label" for="cs-external-share-gb">割り当て容量 (GB)</label>
      <div class="cs-share-limit-control">
        <input type="range" id="cs-external-share-gb" min="1" max="${Math.max(1, maxGb)}" step="1" value="${defaultGb}">
        <output class="cs-share-limit-value" id="cs-external-share-gb-value">${defaultGb} GB</output>
      </div>
      <p class="cs-share-limit-note">ストレージ残容量: 約 ${escapeHtml(bytesToGbLabel(availableBytes))}</p>
      <label class="cs-share-limit-label" for="cs-external-share-label">表示名（任意）</label>
      <input type="text" class="cs-input" id="cs-external-share-label" placeholder="期末レポート提出">
    `;
    externalShareDialogState.path = existingFolder ? targetPath : currentPath;
    externalShareDialogState.folderName = existingFolder ? undefined : "";
  }

  const slider = document.getElementById("cs-external-share-gb");
  const valueEl = document.getElementById("cs-external-share-gb-value");
  const syncGb = () => {
    if (!slider || !valueEl) return;
    valueEl.textContent = `${slider.value} GB`;
  };
  slider?.addEventListener("input", syncGb);
  syncGb();

  document
    .getElementById("cs-external-share-dialog-cancel")
    ?.addEventListener("click", closeExternalShareDialog);
  document.getElementById("cs-external-share-copy")?.addEventListener("click", async () => {
    const input = document.getElementById("cs-external-share-url");
    if (!input?.value) return;
    try {
      await navigator.clipboard.writeText(input.value);
      showToast("リンクをコピーしました");
    } catch {
      input.select();
      document.execCommand("copy");
      showToast("リンクをコピーしました");
    }
  });
  document
    .getElementById("cs-external-share-revoke")
    ?.addEventListener("click", () => {
      handleExternalShareRevoke().catch((err) => showToast(err.message, true));
    });
  document
    .getElementById("cs-external-share-dialog-submit")
    ?.addEventListener("click", () => {
      handleExternalShareSubmit().catch((err) => showToast(err.message, true));
    });

  if (!dialog.open) dialog.showModal();
}

async function handleExternalShareSubmit() {
  const submitBtn = document.getElementById("cs-external-share-dialog-submit");
  const gbInput = document.getElementById("cs-external-share-gb");
  const quota_bytes = gbToBytes(gbInput?.value ?? 1);
  if (!Number.isFinite(quota_bytes) || quota_bytes <= 0) {
    showToast("割り当て容量が不正です", true);
    return;
  }

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "処理中…";
  }

  try {
    if (externalShareDialogState.mode === "manage" && externalShareDialogState.shareId) {
      await patchExternalShareQuota(externalShareDialogState.shareId, quota_bytes);
      showToast("割り当て容量を更新しました");
      closeExternalShareDialog();
      return;
    }

    const nameInput = document.getElementById("cs-external-share-name");
    const labelInput = document.getElementById("cs-external-share-label");
    const name = nameInput?.value?.trim();
    const label = labelInput?.value?.trim();

    const payload = {
      path: externalShareDialogState.path,
      quota_bytes,
      label: label || undefined,
    };
    if (name) payload.name = name;

    const result = await createExternalShare(payload);
    await refreshExternalShareIndex();
    renderRoots();
    renderFileList();
    const body = document.getElementById("cs-external-share-dialog-body");
    const footer = document.getElementById("cs-external-share-dialog-footer");
    const title = document.getElementById("cs-external-share-dialog-title");
    if (body && footer && title) {
      title.textContent = "外部共有リンクを作成しました";
      footer.innerHTML = `
        <button type="button" class="cs-btn cs-btn-primary" id="cs-external-share-dialog-done">閉じる</button>
      `;
      body.innerHTML = `
        <p class="cs-share-dialog-lead">以下のリンクを共有してください。</p>
        <div class="cs-share-result-row">
          <input type="text" class="cs-share-result-input" id="cs-external-share-url" readonly value="${escapeHtml(result.url)}">
          <button type="button" class="cs-btn" id="cs-external-share-copy">コピー</button>
        </div>
      `;
      document
        .getElementById("cs-external-share-dialog-done")
        ?.addEventListener("click", closeExternalShareDialog);
      document
        .getElementById("cs-external-share-copy")
        ?.addEventListener("click", async () => {
          const input = document.getElementById("cs-external-share-url");
          if (!input) return;
          try {
            await navigator.clipboard.writeText(input.value);
            showToast("リンクをコピーしました");
          } catch {
            input.select();
            document.execCommand("copy");
            showToast("リンクをコピーしました");
          }
        });
    }
    showToast("外部共有フォルダを作成しました");
    await loadDirectory();
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent =
        externalShareDialogState.mode === "manage" ? "容量を更新" : "作成";
    }
  }
}

async function handleExternalShareRevoke() {
  if (!externalShareDialogState.shareId) return;
  if (!window.confirm("外部共有を無効化しますか？フォルダ内のファイルは残ります。")) {
    return;
  }
  await revokeExternalShare(externalShareDialogState.shareId);
  showToast("外部共有を無効化しました");
  closeExternalShareDialog();
}

/** 選択項目からショートカット先のフォルダパスを決定 */
function resolveShortcutTargetPath(items, fallbackPath = currentPath) {
  if (!items.length) {
    return fallbackPath?.trim() ?? "";
  }

  const folderPaths = items.map((item) => {
    if (item.type === "folder") return item.path;
    const parts = item.path.split("/").filter(Boolean);
    parts.pop();
    if (parts.length < 2) return getRootPath(item.path);
    return parts.join("/");
  });

  const uniquePaths = [...new Set(folderPaths.filter(Boolean))];
  if (uniquePaths.length === 1) return uniquePaths[0];
  return fallbackPath?.trim() ?? uniquePaths[0] ?? "";
}

function getShortcutLabelForPath(storagePath) {
  const parts = storagePath.split("/").filter(Boolean);
  if (parts.length <= 2) return parts[1] ?? storagePath;
  return parts[parts.length - 1] ?? storagePath;
}

let shortcutDialogPath = "";
let shortcutDialogLabel = "";

function closeShortcutDialog() {
  document.getElementById("cs-shortcut-dialog")?.close();
  shortcutDialogPath = "";
  shortcutDialogLabel = "";
}

function renderShortcutDialogForm(storagePath, label) {
  const body = document.getElementById("cs-shortcut-dialog-body");
  const footer = document.getElementById("cs-shortcut-dialog-footer");
  const title = document.getElementById("cs-shortcut-dialog-title");
  if (!body || !footer || !title) return;

  title.textContent = "ショートカットリンクを作成";
  footer.innerHTML = `
    <button type="button" class="cs-btn" id="cs-shortcut-dialog-cancel">キャンセル</button>
    <button type="button" class="cs-btn cs-btn-primary" id="cs-shortcut-dialog-create">リンクを作成</button>
  `;

  body.innerHTML = `
    <p class="cs-share-dialog-lead">このリンクを開くには ScienceHUB へのログインと、フォルダの閲覧権限が必要です。</p>
    <p class="cs-shortcut-path"><span class="cs-shortcut-path-label">フォルダ</span> ${escapeHtml(label)}</p>
    <p class="cs-shortcut-path-note">${escapeHtml(storagePath)}</p>
  `;

  document.getElementById("cs-shortcut-dialog-cancel")?.addEventListener("click", closeShortcutDialog);
  document.getElementById("cs-shortcut-dialog-create")?.addEventListener("click", () => {
    handleShortcutCreate().catch((err) => showToast(err.message, true));
  });
}

function renderShortcutDialogResult(result) {
  const body = document.getElementById("cs-shortcut-dialog-body");
  const footer = document.getElementById("cs-shortcut-dialog-footer");
  const title = document.getElementById("cs-shortcut-dialog-title");
  if (!body || !footer || !title) return;

  title.textContent = "ショートカットリンクを作成しました";
  footer.innerHTML = `
    <button type="button" class="cs-btn cs-btn-primary" id="cs-shortcut-dialog-done">閉じる</button>
  `;

  body.innerHTML = `
    <p class="cs-share-dialog-lead">以下のリンクを共有してください。閲覧権限のあるユーザーのみ開けます。</p>
    <label class="cs-share-limit-label" for="cs-shortcut-url">ショートカット URL</label>
    <div class="cs-share-result-row">
      <input type="text" class="cs-share-result-input" id="cs-shortcut-url" readonly value="${escapeHtml(result.url)}">
      <button type="button" class="cs-btn" id="cs-shortcut-copy">コピー</button>
    </div>
  `;

  document.getElementById("cs-shortcut-dialog-done")?.addEventListener("click", closeShortcutDialog);
  document.getElementById("cs-shortcut-copy")?.addEventListener("click", async () => {
    const input = document.getElementById("cs-shortcut-url");
    if (!input) return;
    try {
      await navigator.clipboard.writeText(input.value);
      showToast("リンクをコピーしました");
    } catch {
      input.select();
      document.execCommand("copy");
      showToast("リンクをコピーしました");
    }
  });
}

function openShortcutDialog(storagePath, label) {
  const dialog = document.getElementById("cs-shortcut-dialog");
  const trimmedPath = storagePath?.trim() ?? "";
  if (!dialog || !trimmedPath) {
    showToast("ショートカットを作成するフォルダを開いてください", true);
    return;
  }

  shortcutDialogPath = trimmedPath;
  shortcutDialogLabel = label?.trim() || getShortcutLabelForPath(trimmedPath);
  renderShortcutDialogForm(shortcutDialogPath, shortcutDialogLabel);
  if (!dialog.open) dialog.showModal();
}

function openShortcutDialogForItem(item) {
  const storagePath = resolveShortcutTargetPath([item], currentPath);
  const label =
    item.type === "folder"
      ? item.name
      : getShortcutLabelForPath(storagePath);
  openShortcutDialog(storagePath, label);
}

function openShortcutDialogFromSelection() {
  if (trashView) {
    showToast("ごみ箱ではショートカットを作成できません", true);
    return;
  }
  if (webSitesView) {
    showToast("公開サイトではショートカットを作成できません", true);
    return;
  }

  const items = getSelectedItems();
  if (items.length === 0) {
    const path = currentPath?.trim() ?? "";
    if (!path) {
      showToast("ショートカットを作成するフォルダを開いてください", true);
      return;
    }
    openShortcutDialog(path, getShortcutLabelForPath(path));
    return;
  }

  const storagePath = resolveShortcutTargetPath(items, currentPath);
  if (!storagePath) {
    showToast("ショートカット先のフォルダを特定できません", true);
    return;
  }

  const label = getShortcutLabelForPath(storagePath);
  openShortcutDialog(storagePath, label);
}

async function handleShortcutCreate() {
  if (!shortcutDialogPath) {
    showToast("ショートカット先のフォルダがありません", true);
    return;
  }

  const createBtn = document.getElementById("cs-shortcut-dialog-create");
  if (createBtn) {
    createBtn.disabled = true;
    createBtn.textContent = "作成中…";
  }

  try {
    const result = await createShortcutLink(shortcutDialogPath, shortcutDialogLabel);
    renderShortcutDialogResult(result);
    showToast("ショートカットリンクを作成しました");
  } finally {
    if (createBtn) {
      createBtn.disabled = false;
      createBtn.textContent = "リンクを作成";
    }
  }
}

async function handleDelete() {
  if (selectedItems.size === 0) {
    showToast("削除する項目を選択してください", true);
    return;
  }
  if (isWebSiteFileView()) {
    await deleteWebSiteSelection([...selectedItems]);
    return;
  }
  if (!confirm(`${selectedItems.size} 件をごみ箱に移動しますか？`)) return;

  const tasks = [...selectedItems]
    .map((path) => ({ path, item: getItemByPath(path) }))
    .filter((entry) => entry.item);

  await deleteItemsToTrash(tasks);
}

function bindEvents() {
  bindMarqueeSelection();
  bindSortControls();
  bindSearchControls();
  bindViewModeControls();
  bindMobileShellControls();

  document.getElementById("cs-upload-input")?.addEventListener("change", (e) => {
    const files = [...(e.target.files ?? [])];
    e.target.value = "";
    if (files.length) handleUpload(files);
  });

  document.getElementById("cs-upload-folder-input")?.addEventListener("change", (e) => {
    const files = [...(e.target.files ?? [])];
    e.target.value = "";
    if (files.length) handleUpload(files);
  });

  document.getElementById("cs-upload-btn")?.addEventListener("click", () => {
    document.getElementById("cs-upload-input")?.click();
  });

  document.getElementById("cs-upload-folder-btn")?.addEventListener("click", () => {
    document.getElementById("cs-upload-folder-input")?.click();
  });

  document.getElementById("cs-mkdir-btn")?.addEventListener("click", handleMkdir);
  document.getElementById("cs-delete-btn")?.addEventListener("click", handleDelete);
  document.getElementById("cs-rename-btn")?.addEventListener("click", handleRename);
  document.getElementById("cs-download-btn")?.addEventListener("click", handleDownloadSelected);
  document.getElementById("cs-shortcut-btn")?.addEventListener("click", openShortcutDialogFromSelection);
  document.getElementById("cs-trash-back-btn")?.addEventListener("click", exitTrashView);
  document.getElementById("cs-trash-restore-btn")?.addEventListener("click", handleTrashRestore);
  document.getElementById("cs-trash-purge-btn")?.addEventListener("click", handleTrashPurge);
  document.getElementById("cs-trash-empty-btn")?.addEventListener("click", handleTrashEmpty);
  document.getElementById("cs-websites-back-btn")?.addEventListener("click", handleWebSitesBack);
  document.getElementById("cs-websites-open-app-btn")?.addEventListener("click", openWebsitePublishApp);
  document.getElementById("cs-websites-open-url-btn")?.addEventListener("click", openWebSitePublicUrl);

  document.addEventListener("click", (e) => {
    const menu = document.getElementById("cs-context-menu");
    if (!menu || menu.hidden) return;
    if (!menu.contains(e.target)) hideContextMenu();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") hideContextMenu();
  });

  document.getElementById("cs-website-edit-close")?.addEventListener("click", closeWebSiteTextEditor);
  document.getElementById("cs-website-edit-cancel")?.addEventListener("click", closeWebSiteTextEditor);
  document.getElementById("cs-website-edit-runa-btn")?.addEventListener("click", () => {
    if (editingWebSitePath) syncWebSiteEditorRunaContext(editingWebSitePath);
    toggleWebsiteEditorRuna();
  });
  document.getElementById("cs-website-edit-dialog")?.addEventListener("close", () => {
    if (editingWebSitePath) {
      editingWebSitePath = null;
      clearWebsiteEditorRunaContext();
      hideWebsiteEditorRuna();
    }
  });
  setWebsiteEditorRunaFileSyncHandler(applyRunaUpdateToWebSiteEditor);
  initWebsiteEditorRuna();
  document.getElementById("cs-website-edit-form")?.addEventListener("submit", (e) => {
    saveWebSiteTextEditor(e).catch((err) => {
      showToast(err instanceof Error ? err.message : "保存に失敗しました", true);
    });
  });

  document.addEventListener("paste", (e) => {
    if (shouldIgnorePasteTarget(e.target)) return;
    if (!canUploadToCurrentView()) return;

    const files = collectMediaFilesFromClipboard(e.clipboardData);
    if (files.length === 0) return;

    e.preventDefault();
    handleUpload(files).catch((err) => {
      showToast(err?.message ?? "貼り付けのアップロードに失敗しました", true);
    });
  });

  document.addEventListener("scroll", hideContextMenu, true);
  window.addEventListener("resize", hideContextMenu);

  document.getElementById("cs-preview-close")?.addEventListener("click", closePreview);
  document.getElementById("cs-preview-close-btn")?.addEventListener("click", closePreview);
  document.getElementById("cs-preview-dialog")?.addEventListener("close", cleanupPreview);
  document.getElementById("cs-preview-prev")?.addEventListener("click", () => previewAdjacent(-1));
  document.getElementById("cs-preview-next")?.addEventListener("click", () => previewAdjacent(1));
  document.getElementById("cs-preview-dialog")?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      previewAdjacent(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      previewAdjacent(1);
    }
  });
  document.getElementById("cs-preview-download")?.addEventListener("click", () => {
    if (previewPath) downloadFile(previewPath);
  });
  document.getElementById("cs-preview-office-browser")?.addEventListener("click", () => {
    if (!currentOfficePreviewInfo) return;
    try {
      openOfficeInBrowserTab(currentOfficePreviewInfo);
    } catch (err) {
      showToast(err.message ?? "ブラウザで開けませんでした", true);
    }
  });
  document.getElementById("cs-preview-office-app")?.addEventListener("click", () => {
    if (!currentOfficePreviewInfo) return;
    try {
      openOfficeInDesktopApp(currentOfficePreviewInfo);
    } catch (err) {
      showToast(err.message ?? "アプリで開けませんでした", true);
    }
  });
  document.getElementById("cs-preview-excalidraw-edit")?.addEventListener("click", () => {
    const btn = document.getElementById("cs-preview-excalidraw-edit");
    const path = btn?.dataset.path || previewPath;
    if (!path) return;
    const url = `/apps/excalidraw/?storagePath=${encodeURIComponent(path)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });

  document.getElementById("cs-share-dialog-close")?.addEventListener("click", closeShareDialog);
  document.getElementById("cs-share-dialog")?.addEventListener("cancel", closeShareDialog);

  document
  document.getElementById("cs-external-share-btn")?.addEventListener("click", () => {
    openExternalShareFromToolbar();
  });
  document
    .getElementById("cs-external-share-dialog-close")
    ?.addEventListener("click", closeExternalShareDialog);
  document
    .getElementById("cs-external-share-dialog")
    ?.addEventListener("cancel", closeExternalShareDialog);

  document.getElementById("cs-shortcut-dialog-close")?.addEventListener("click", closeShortcutDialog);
  document.getElementById("cs-shortcut-dialog")?.addEventListener("cancel", closeShortcutDialog);

  const dropZone = document.getElementById("cs-drop-zone");
  dropZone?.addEventListener("dragover", (e) => {
    if (activeDragMoveItems?.length) return;
    e.preventDefault();
    dropZone.classList.add("is-dragover");
  });
  dropZone?.addEventListener("dragleave", () => {
    dropZone.classList.remove("is-dragover");
  });
  dropZone?.addEventListener("drop", async (e) => {
    e.preventDefault();
    dropZone.classList.remove("is-dragover");
    if (!canUploadToCurrentView() || activeDragMoveItems?.length) return;
    try {
      const files = await collectFilesFromDataTransfer(e.dataTransfer);
      if (files.length) handleUpload(files);
    } catch (err) {
      showToast(err?.message ?? "ファイルの読み込みに失敗しました", true);
    }
  });

  document.getElementById("cs-properties-dialog-close")?.addEventListener("click", () => {
    document.getElementById("cs-properties-dialog")?.close();
  });
  document.getElementById("cs-properties-dialog-ok")?.addEventListener("click", () => {
    document.getElementById("cs-properties-dialog")?.close();
  });
  document.getElementById("cs-properties-dialog")?.addEventListener("cancel", (e) => {
    e.preventDefault();
    e.target.close();
  });

  const onListEmptyContextMenu = (e) => {
    if (e.target.closest(".cs-file-entry")) return;
    e.preventDefault();
    selectedItems.clear();
    selectionAnchorIndex = -1;
    syncExplorerChrome();
    showEmptyContextMenu(e.clientX, e.clientY);
  };
  document.getElementById("cs-table-wrap")?.addEventListener("contextmenu", onListEmptyContextMenu);
  document.getElementById("cs-icon-grid")?.addEventListener("contextmenu", onListEmptyContextMenu);
}

async function init() {
  const ok = await checkAccess();
  if (!ok) return;
  applyChromeIcons();
  initExplorerShell({
    onQuickSearch: (q) => {
      const legacy = document.getElementById("cs-search-input");
      if (legacy) legacy.value = q;
      if (!q.trim() && !searchActive) return;
      if (!q.trim()) {
        document.getElementById("cs-search-clear")?.click();
        return;
      }
      searchScope = "folder";
      applySearch();
    },
    onNavBack: () => navigatePathHistory(-1),
    onNavForward: () => navigatePathHistory(1),
    onNavUp: () => navigateToParentFolder(),
    onShareSelection: () => {
      const selected = getSelectedStorageItems();
      if (selected.length === 1 && selected[0].type === "folder") {
        openExternalShareDialog({ path: selected[0].path, existingFolder: true }).catch((err) =>
          showToast(err.message, true)
        );
        return;
      }
      const files = getSelectedFileItems();
      if (files.length === 0) {
        if (selected.length > 1) {
          showToast("ファイルを選ぶか、フォルダは1つだけ選んで共有してください", true);
        } else {
          showToast("共有するファイルを選択してください", true);
        }
        return;
      }
      openShareDialog(files);
    },
    onSortField: (field) => applySort(field),
    onSortOrder: (order) => setSortOrder(order),
    onViewModeChange: (mode) => handleViewModeChange(mode),
    onToggleDetails: () => {
      setDetailsPaneOpen(!detailsPaneOpen);
      syncExplorerChrome();
    },
    onCloseDetails: () => {
      setDetailsPaneOpen(false);
    },
  });
  document.getElementById("cs-details-toggle")?.addEventListener("click", () => {
    setDetailsPaneOpen(!detailsPaneOpen);
    syncExplorerChrome();
  });
  window.addEventListener("cs-explorer-reload", () => refreshListing());
  webPublishAccess = await checkWebPublishAccess();
  loadSortPreference();
  bindEvents();
  initAgentTokensDialog();
  initRunaPanel({
    placeholder: "このフォルダや添付ファイルについて質問…",
    getContext: () => {
      if (trashView) return { trashView: true };
      if (webSitesView) {
        return {
          webSitesView: true,
          webSiteId: currentWebSiteId,
          webSiteDir: webSiteDir || null,
        };
      }
      if (searchActive) return { searchActive: true };
      return {
        storagePath: currentPath || null,
        trashView: false,
        webSitesView: false,
        searchActive: false,
      };
    },
    getContextLabel: () => {
      if (trashView) return "ごみ箱";
      if (webSitesView) {
        if (currentWebSiteId) {
          const site = getWebSiteById(currentWebSiteId);
          const suffix = webSiteDir ? ` / ${webSiteDir}` : "";
          return `公開サイト · ${site?.title ?? "サイト"}${suffix}`;
        }
        return "公開サイト";
      }
      if (searchActive) return "検索結果";
      return currentPath || "ルート";
    },
  });
  updateSortUi();
  updateToolbarForView();
  updateViewModeUi();
  const toast = document.getElementById("cs-toast");
  if (toast) {
    toast.hidden = true;
    toast.textContent = "";
  }
  const searchPanel = document.getElementById("cs-search-panel");
  if (searchPanel) searchPanel.hidden = true;
  syncListTableGridColumns();
  if (isMobileLayout()) detailsPaneOpen = false;
  syncDetailsPaneChrome();
  await loadRoots();
  await refreshExternalShareIndex();
}

init();
