/**
 * エクスプローラー風シェル（コマンドバー / ナビ / ステータス / 詳細ペイン）
 */

import { iconHtml } from "./hub-icon.js";

/** @type {{
 *   onQuickSearch?: (q: string) => void;
 *   onNavBack?: () => void;
 *   onNavForward?: () => void;
 *   onNavUp?: () => void;
 *   onShareSelection?: () => void;
 *   onToggleDetails?: () => void;
 *   onCloseDetails?: () => void;
 *   onSortField?: (field: string) => void;
 *   onSortOrder?: (order: "asc" | "desc") => void;
 *   onViewModeChange?: (mode: string) => void;
 * } | null} */
let shellHooks = null;

/** @type {string | null} */
let openMenu = null;

/** @type {Set<string>} */
export const treeExpandedPaths = new Set();

/**
 * @param {object} hooks
 */
export function initExplorerShell(hooks = {}) {
  shellHooks = hooks;
  mountCommandBar();
  bindAddressNav();
  bindQuickSearch();
  bindDetailsClose();
  document.addEventListener("pointerdown", onDocPointerDown, true);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllMenus();
  });
}

function mountCommandBar() {
  const mount = document.getElementById("cs-cmdbar");
  if (!mount) return;
  mount.innerHTML = buildCmdbarHtml();
  wireCmdbar(mount);
}

function buildCmdbarHtml() {
  const sep = '<span class="cs-cmd-sep" aria-hidden="true"></span>';
  const pop = (name, body, right = false) =>
    `<div class="cs-popover${right ? " is-right" : ""}" data-popover="${name}" hidden role="menu">${body}</div>`;

  const filesBar = `
    <div class="cs-cmdbar-inner" id="cs-cmdbar-files" role="toolbar" aria-label="コマンド">
      <div class="cs-menu-anchor">
        <div class="cs-cmd-split is-primary">
          <button type="button" class="cs-cmd is-primary" data-proxy="cs-mkdir-btn">
            ${iconHtml("folderPlus")}<span class="cs-cmd--label">新規フォルダー</span>
          </button>
          <button type="button" class="cs-cmd is-primary cs-cmd--icon" data-menu="new" aria-haspopup="menu" aria-label="新規作成メニュー">
            ${iconHtml("chevronDown", "hub-icon hub-icon--sm")}
          </button>
        </div>
        ${pop(
          "new",
          `
          <button type="button" class="cs-popitem" data-proxy="cs-mkdir-btn">${iconHtml("folderPlus", "hub-icon hub-icon--sm")}<span>新しいフォルダー</span></button>
          <button type="button" class="cs-popitem" data-proxy="cs-upload-btn">${iconHtml("upload", "hub-icon hub-icon--sm")}<span>ファイルをアップロード</span></button>
          <button type="button" class="cs-popitem" data-proxy="cs-upload-folder-btn">${iconHtml("uploadFolder", "hub-icon hub-icon--sm")}<span>フォルダーをアップロード</span></button>
        `
        )}
      </div>
      ${sep}
      <div class="cs-menu-anchor">
        <div class="cs-cmd-split">
          <button type="button" class="cs-cmd" data-proxy="cs-upload-btn">
            ${iconHtml("upload")}<span class="cs-cmd--label">アップロード</span>
          </button>
          <button type="button" class="cs-cmd cs-cmd--icon" data-menu="upload" aria-haspopup="menu" aria-label="アップロードメニュー">
            ${iconHtml("chevronDown", "hub-icon hub-icon--sm")}
          </button>
        </div>
        ${pop(
          "upload",
          `
          <button type="button" class="cs-popitem" data-proxy="cs-upload-btn">${iconHtml("upload", "hub-icon hub-icon--sm")}<span>ファイルをアップロード</span></button>
          <button type="button" class="cs-popitem" data-proxy="cs-upload-folder-btn">${iconHtml("uploadFolder", "hub-icon hub-icon--sm")}<span>フォルダーをアップロード</span></button>
        `
        )}
      </div>
      <button type="button" class="cs-cmd" data-proxy="cs-download-btn" id="cs-cmd-download">
        ${iconHtml("download")}<span class="cs-cmd--label">ダウンロード</span>
      </button>
      ${sep}
      <button type="button" class="cs-cmd" id="cs-cmd-share" data-action="share-selection">
        ${iconHtml("share")}<span class="cs-cmd--label">共有</span>
      </button>
      <button type="button" class="cs-cmd" data-proxy="cs-rename-btn" id="cs-cmd-rename">
        ${iconHtml("rename")}<span class="cs-cmd--label">名前の変更</span>
      </button>
      <button type="button" class="cs-cmd is-danger" data-proxy="cs-delete-btn" id="cs-cmd-delete">
        ${iconHtml("trash")}<span class="cs-cmd--label">削除</span>
      </button>
      <span class="cs-cmdbar-spacer"></span>
      <div class="cs-menu-anchor">
        <button type="button" class="cs-cmd" data-menu="sort" aria-haspopup="menu">
          ${iconHtml("sort")}<span class="cs-cmd--label">並べ替え</span>${iconHtml("chevronDown", "hub-icon hub-icon--sm")}
        </button>
        ${pop(
          "sort",
          `
          <p class="cs-popover-label">並べ替えの基準</p>
          <button type="button" class="cs-popitem" data-sort-field="name">名前</button>
          <button type="button" class="cs-popitem" data-sort-field="updatedAt">更新日時</button>
          <button type="button" class="cs-popitem" data-sort-field="createdAt">作成日時</button>
          <button type="button" class="cs-popitem" data-sort-field="createdBy">作成者</button>
          <button type="button" class="cs-popitem" data-sort-field="updatedBy">更新者</button>
          <button type="button" class="cs-popitem" data-sort-field="size">サイズ</button>
          <p class="cs-popover-label">順序</p>
          <button type="button" class="cs-popitem" data-sort-order="asc">昇順</button>
          <button type="button" class="cs-popitem" data-sort-order="desc">降順</button>
        `,
          true
        )}
      </div>
      <div class="cs-menu-anchor">
        <button type="button" class="cs-cmd" data-menu="view" aria-haspopup="menu">
          ${iconHtml("columns")}<span class="cs-cmd--label">表示</span>${iconHtml("chevronDown", "hub-icon hub-icon--sm")}
        </button>
        ${pop(
          "view",
          `
          <button type="button" class="cs-popitem" data-view-mode="list">${iconHtml("columns", "hub-icon hub-icon--sm")}<span>詳細</span></button>
          <button type="button" class="cs-popitem" data-view-mode="icons">${iconHtml("grid", "hub-icon hub-icon--sm")}<span>大アイコン</span></button>
          <div class="cs-popover-sep"></div>
          <button type="button" class="cs-popitem" data-toggle-details>${iconHtml("sidebar", "hub-icon hub-icon--sm")}<span>詳細ウィンドウ</span></button>
        `,
          true
        )}
      </div>
      <div class="cs-menu-anchor">
        <button type="button" class="cs-cmd cs-cmd--icon" data-menu="more" aria-label="その他のコマンド" title="その他">
          ${iconHtml("more")}
        </button>
        ${pop(
          "more",
          `
          <button type="button" class="cs-popitem" data-proxy="cs-shortcut-btn">${iconHtml("link", "hub-icon hub-icon--sm")}<span>ショートカットリンク</span></button>
          <button type="button" class="cs-popitem" data-proxy="cs-external-share-btn">${iconHtml("globe", "hub-icon hub-icon--sm")}<span>外部共有フォルダ</span></button>
          <button type="button" class="cs-popitem" data-proxy="cs-agent-btn">${iconHtml("ai", "hub-icon hub-icon--sm")}<span>AI エージェント連携</span></button>
          <button type="button" class="cs-popitem" id="cs-cmd-reload">${iconHtml("refresh", "hub-icon hub-icon--sm")}<span>再読み込み</span></button>
          <button type="button" class="cs-popitem" id="cs-cmd-advanced-search">${iconHtml("search", "hub-icon hub-icon--sm")}<span>詳細検索…</span></button>
        `,
          true
        )}
      </div>
    </div>
  `;

  const trashBar = `
    <div class="cs-cmdbar-inner" id="cs-cmdbar-trash" role="toolbar" aria-label="ごみ箱" hidden>
      <button type="button" class="cs-cmd" data-proxy="cs-trash-restore-btn">${iconHtml("restore")}<span class="cs-cmd--label">復元</span></button>
      ${sep}
      <button type="button" class="cs-cmd is-danger" data-proxy="cs-trash-purge-btn">${iconHtml("trash")}<span class="cs-cmd--label">完全削除</span></button>
      <button type="button" class="cs-cmd is-danger" data-proxy="cs-trash-empty-btn">${iconHtml("alert")}<span class="cs-cmd--label">ごみ箱を空にする</span></button>
      <span class="cs-cmdbar-spacer"></span>
      <button type="button" class="cs-cmd" data-proxy="cs-trash-back-btn">${iconHtml("arrowLeft")}<span class="cs-cmd--label">ファイル一覧</span></button>
    </div>
  `;

  const websitesBar = `
    <div class="cs-cmdbar-inner" id="cs-cmdbar-websites" role="toolbar" aria-label="公開サイト" hidden>
      <button type="button" class="cs-cmd" data-proxy="cs-websites-open-url-btn">${iconHtml("globe")}<span class="cs-cmd--label">公開URLを開く</span></button>
      <button type="button" class="cs-cmd" data-proxy="cs-websites-open-app-btn">${iconHtml("ai")}<span class="cs-cmd--label">公開アプリ</span></button>
      <span class="cs-cmdbar-spacer"></span>
      <button type="button" class="cs-cmd" data-proxy="cs-websites-back-btn">${iconHtml("arrowLeft")}<span class="cs-cmd--label">戻る</span></button>
    </div>
  `;

  return filesBar + trashBar + websitesBar;
}

/**
 * @param {HTMLElement} mount
 */
/**
 * overflow クリップを避けるため、トリガー直下ではなく viewport 基準で配置
 * @param {HTMLElement} anchorBtn
 * @param {HTMLElement} pop
 */
function positionCmdbarPopover(anchorBtn, pop) {
  const rect = anchorBtn.getBoundingClientRect();
  pop.style.top = `${Math.round(rect.bottom + 4)}px`;
  if (pop.classList.contains("is-right")) {
    pop.style.left = "auto";
    pop.style.right = `${Math.round(window.innerWidth - rect.right)}px`;
  } else {
    pop.style.right = "auto";
    pop.style.left = `${Math.round(rect.left)}px`;
  }
}

function wireCmdbar(mount) {
  mount.querySelectorAll("[data-proxy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeAllMenus();
      document.getElementById(btn.dataset.proxy)?.click();
    });
  });

  mount.querySelectorAll(".cs-cmdbar-inner").forEach((barInner) => {
    barInner.addEventListener(
      "scroll",
      () => {
        if (openMenu) closeAllMenus();
      },
      { passive: true }
    );
  });

  mount.querySelectorAll("[data-menu]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const key = btn.dataset.menu;
      if (!key) return;
      const anchor = btn.closest(".cs-menu-anchor") ?? btn;
      openMenu = openMenu === key ? null : key;
      mount.querySelectorAll("[data-popover]").forEach((pop) => {
        const show = pop.dataset.popover === openMenu;
        pop.hidden = !show;
        if (show) positionCmdbarPopover(anchor, pop);
      });
    });
  });

  mount.querySelector("#cs-cmd-share")?.addEventListener("click", () => {
    closeAllMenus();
    shellHooks?.onShareSelection?.();
  });

  mount.querySelector("#cs-cmd-reload")?.addEventListener("click", () => {
    closeAllMenus();
    window.dispatchEvent(new CustomEvent("cs-explorer-reload"));
  });

  mount.querySelector("#cs-cmd-advanced-search")?.addEventListener("click", () => {
    closeAllMenus();
    const panel = document.getElementById("cs-search-panel");
    if (panel) panel.hidden = !panel.hidden;
  });

  mount.querySelectorAll("[data-sort-field]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const field = btn.dataset.sortField;
      if (field) shellHooks?.onSortField?.(field);
      closeAllMenus();
    });
  });

  mount.querySelectorAll("[data-sort-order]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const order = btn.dataset.sortOrder;
      if (order === "asc" || order === "desc") shellHooks?.onSortOrder?.(order);
      closeAllMenus();
    });
  });

  mount.querySelectorAll("[data-view-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.viewMode;
      if (mode) shellHooks?.onViewModeChange?.(mode);
      closeAllMenus();
    });
  });

  mount.querySelector("[data-toggle-details]")?.addEventListener("click", () => {
    closeAllMenus();
    shellHooks?.onToggleDetails?.();
  });
}

function closeAllMenus() {
  openMenu = null;
  document.querySelectorAll("#cs-cmdbar [data-popover]").forEach((pop) => {
    pop.hidden = true;
  });
}

/**
 * @param {PointerEvent} e
 */
function onDocPointerDown(e) {
  const bar = document.getElementById("cs-cmdbar");
  if (!bar || bar.contains(e.target)) return;
  closeAllMenus();
}

function bindAddressNav() {
  document.getElementById("cs-nav-back")?.addEventListener("click", () => shellHooks?.onNavBack?.());
  document.getElementById("cs-nav-forward")?.addEventListener("click", () => shellHooks?.onNavForward?.());
  document.getElementById("cs-nav-up")?.addEventListener("click", () => shellHooks?.onNavUp?.());
}

function bindQuickSearch() {
  const quick = document.getElementById("cs-search-quick");
  const legacy = document.getElementById("cs-search-input");
  if (!quick) return;
  quick.addEventListener("input", () => {
    if (legacy) legacy.value = quick.value;
    shellHooks?.onQuickSearch?.(quick.value);
  });
  quick.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      document.getElementById("cs-search-btn")?.click();
    }
  });
  document.getElementById("cs-search-quick-clear")?.addEventListener("click", () => {
    quick.value = "";
    if (legacy) legacy.value = "";
    document.getElementById("cs-search-clear")?.click();
  });
}

function bindDetailsClose() {
  document.getElementById("cs-details-close")?.addEventListener("click", () => {
    shellHooks?.onCloseDetails?.();
  });
}

/**
 * @param {{ trashView?: boolean; webSitesView?: boolean; selectionCount?: number }} state
 */
/**
 * コマンドバーの並べ替え・表示メニューに現在値を反映する
 * @param {{ sortField?: string; sortOrder?: string; viewMode?: string }} state
 */
export function syncExplorerMenuState(state) {
  const bar = document.getElementById("cs-cmdbar");
  if (!bar) return;
  const { sortField, sortOrder, viewMode } = state;
  if (sortField) {
    bar.querySelectorAll("[data-sort-field]").forEach((btn) => {
      btn.classList.toggle("is-checked", btn.dataset.sortField === sortField);
    });
  }
  if (sortOrder) {
    bar.querySelectorAll("[data-sort-order]").forEach((btn) => {
      btn.classList.toggle("is-checked", btn.dataset.sortOrder === sortOrder);
    });
  }
  if (viewMode) {
    bar.querySelectorAll("[data-view-mode]").forEach((btn) => {
      btn.classList.toggle("is-checked", btn.dataset.viewMode === viewMode);
    });
  }
}

export function syncCmdbarMode(state) {
  const { trashView = false, webSitesView = false, selectionCount = 0 } = state;
  document.getElementById("cs-cmdbar-files")?.toggleAttribute("hidden", trashView || webSitesView);
  document.getElementById("cs-cmdbar-trash")?.toggleAttribute("hidden", !trashView);
  document.getElementById("cs-cmdbar-websites")?.toggleAttribute("hidden", !webSitesView);

  const hasSel = selectionCount > 0;
  document.getElementById("cs-cmd-download")?.toggleAttribute("disabled", !hasSel);
  document.getElementById("cs-cmd-share")?.toggleAttribute("disabled", !hasSel);
  document.getElementById("cs-cmd-rename")?.toggleAttribute("disabled", selectionCount !== 1);
  document.getElementById("cs-cmd-delete")?.toggleAttribute("disabled", !hasSel);
}

/**
 * @param {{ total: number; selectedCount: number; selectedLabel?: string; query?: string; viewLabel?: string; freeLabel?: string }} info
 */
export function updateStatusBar(info) {
  const el = document.getElementById("cs-status");
  if (!el) return;
  const parts = [
    `<span class="cs-status-item"><span class="cs-status-strong">${info.total}</span> 項目</span>`,
  ];
  if (info.selectedCount > 0) {
    parts.push('<span class="cs-status-sep"></span>');
    parts.push(
      `<span class="cs-status-item"><span class="cs-status-strong">${info.selectedCount}</span> 件を選択${info.selectedLabel ? ` <span class="cs-status-muted">（${escapeHtml(info.selectedLabel)}）</span>` : ""}</span>`
    );
  }
  if (info.query?.trim()) {
    parts.push('<span class="cs-status-sep"></span>');
    parts.push(`<span class="cs-status-item">「${escapeHtml(info.query.trim())}」で絞り込み中</span>`);
  }
  parts.push('<span class="cs-status-spacer"></span>');
  if (info.freeLabel) {
    parts.push(
      `<span class="cs-status-item cs-status-hide-sm">${iconHtml("harddrive", "hub-icon hub-icon--sm")}空き ${escapeHtml(info.freeLabel)}</span>`
    );
    parts.push('<span class="cs-status-sep cs-status-hide-sm"></span>');
  }
  if (info.viewLabel) {
    parts.push(`<span class="cs-status-item cs-status-hide-sm">${escapeHtml(info.viewLabel)}</span>`);
  }
  el.innerHTML = parts.join("");
}

/**
 * @param {string} s
 */
function escapeHtml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * @param {{ empty?: string; multi?: { count: number; totalSizeLabel?: string } } | {
 *   heroHtml: string;
 *   name: string;
 *   typeLabel: string;
 *   sizeLabel: string;
 *   updatedLabel: string;
 *   updatedBy: string;
 *   locationLabel: string;
 *   primaryLabel: string;
 *   primaryIcon: string;
 *   showShareLink?: boolean;
 *   showDownload?: boolean;
 *   showExternalShare?: boolean;
 * }} payload
 */
export function updateDetailsPane(payload) {
  const pane = document.getElementById("cs-details");
  const body = document.getElementById("cs-details-body");
  if (!pane || !body) return;

  if (payload.empty) {
    pane.hidden = false;
    body.innerHTML = `<div class="cs-details-empty">${iconHtml("info")}<span>${escapeHtml(payload.empty)}</span></div>`;
    return;
  }

  if (payload.multi) {
    pane.hidden = false;
    const totalLine = payload.multi.totalSizeLabel
      ? `<span>合計 ${escapeHtml(payload.multi.totalSizeLabel)}</span>`
      : "";
    body.innerHTML = `<div class="cs-details-empty">${iconHtml("info")}<span>${payload.multi.count} 件を選択中</span>${totalLine}</div>`;
    return;
  }

  pane.hidden = false;
  const shareBtn = payload.showShareLink
    ? `<button type="button" class="cs-details-btn" data-details-action="share">${iconHtml("share", "hub-icon hub-icon--sm")}共有リンクを作成</button>`
    : "";
  const downloadBtn = payload.showDownload
    ? `<button type="button" class="cs-details-btn" data-details-action="download">${iconHtml("download", "hub-icon hub-icon--sm")}ダウンロード</button>`
    : "";
  const externalBtn = payload.showExternalShare
    ? `<button type="button" class="cs-details-btn" data-details-action="external-share">${iconHtml("globe", "hub-icon hub-icon--sm")}外部共有フォルダ</button>`
    : "";

  body.innerHTML = `
    <div class="cs-details-hero">${payload.heroHtml}</div>
    <p class="cs-details-name">${escapeHtml(payload.name)}</p>
    <p class="cs-details-sub">${escapeHtml(payload.typeLabel)}</p>
    <dl class="cs-dl">
      <dt>サイズ</dt>
      <dd>${escapeHtml(payload.sizeLabel)}</dd>
      <dt>更新日時</dt>
      <dd>${escapeHtml(payload.updatedLabel)}</dd>
      <dt>更新者</dt>
      <dd>${escapeHtml(payload.updatedBy)}</dd>
      <dt>場所</dt>
      <dd>${escapeHtml(payload.locationLabel)}</dd>
    </dl>
    <div class="cs-details-actions">
      <button type="button" class="cs-details-btn is-primary" data-details-action="primary">${iconHtml(payload.primaryIcon, "hub-icon hub-icon--sm")}${escapeHtml(payload.primaryLabel)}</button>
      ${shareBtn}
      ${downloadBtn}
      ${externalBtn}
    </div>
  `;
}

/** 詳細ペイン内ボタンにハンドラを付与 */
export function bindDetailsPaneActions(handlers) {
  const body = document.getElementById("cs-details-body");
  if (!body) return;
  for (const [action, fn] of Object.entries(handlers)) {
    body.querySelector(`[data-details-action="${action}"]`)?.addEventListener("click", fn);
  }
}

export function setNavButtons({ canBack, canForward, canUp }) {
  const back = document.getElementById("cs-nav-back");
  const fwd = document.getElementById("cs-nav-forward");
  const up = document.getElementById("cs-nav-up");
  if (back) back.disabled = !canBack;
  if (fwd) fwd.disabled = !canForward;
  if (up) up.disabled = !canUp;
}

/**
 * パンくずの区切りをデザイン準拠の chevron に差し替え
 */
export function decorateBreadcrumb() {
  const nav = document.getElementById("cs-breadcrumb");
  if (!nav) return;
  nav.querySelectorAll(".cs-crumb-sep").forEach((sep) => {
    sep.innerHTML = iconHtml("chevronRight", "hub-icon hub-icon--sm");
    sep.setAttribute("aria-hidden", "true");
  });
}

const CHROME_ICON_TARGETS = [
  ["cs-sidebar-toggle", "rows"],
  ["cs-nav-back", "arrowLeft"],
  ["cs-nav-forward", "arrowRight"],
  ["cs-nav-up", "arrowUp"],
  ["cs-details-close", "close"],
  ["cs-details-toggle", "sidebar"],
  ["cs-view-mode-list", "columns"],
  ["cs-view-mode-icons", "grid"],
  ["cs-search-quick-clear", "close"],
];

/** 静的ボタンへ hub-icon を挿入 */
export function applyChromeIcons() {
  for (const [id, name] of CHROME_ICON_TARGETS) {
    const el = document.getElementById(id);
    if (el && !el.querySelector("svg")) {
      el.innerHTML = iconHtml(name, id.startsWith("cs-view") ? "hub-icon hub-icon--sm" : "hub-icon");
    }
  }
  const searchBox = document.querySelector(".cs-searchbox");
  if (searchBox && !searchBox.querySelector(".cs-searchbox-icon")) {
    searchBox.insertAdjacentHTML(
      "afterbegin",
      iconHtml("search", "hub-icon hub-icon--sm cs-searchbox-icon")
    );
  }
}