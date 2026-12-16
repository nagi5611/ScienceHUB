/**
 * エクスプローラー風コンテキストメニュー（.cs-ctx）
 */

import { iconHtml } from "./hub-icon.js";

/** @type {HTMLElement | null} */
let menuEl = null;

/** @type {(() => void) | null} */
let outsideHandler = null;

/**
 * @typedef {{
 *   id: string;
 *   label?: string;
 *   icon?: string;
 *   keyHint?: string;
 *   danger?: boolean;
 *   disabled?: boolean;
 *   children?: Array<{ id: string; label: string; icon?: string }>;
 * }} CtxAction
 */

function ensureMenu() {
  let menu = document.getElementById("cs-context-menu");
  if (!menu) {
    menu = document.createElement("div");
    menu.id = "cs-context-menu";
    menu.setAttribute("role", "menu");
    menu.setAttribute("aria-label", "ファイルメニュー");
    document.body.appendChild(menu);
  }
  menu.className = "cs-ctx";
  menu.hidden = true;
  menuEl = menu;
  return menu;
}

function removeOutsideHandler() {
  if (outsideHandler) {
    document.removeEventListener("pointerdown", outsideHandler, true);
    document.removeEventListener("keydown", outsideHandler, true);
    outsideHandler = null;
  }
}

export function hideExplorerContextMenu() {
  const menu = document.getElementById("cs-context-menu");
  if (menu) menu.hidden = true;
  removeOutsideHandler();
}

function renderAction(action) {
  if (action.id === "sep") {
    return '<div class="cs-ctx-sep" role="separator"></div>';
  }

  if (action.children?.length) {
    const childHtml = action.children
      .map(
        (child) =>
          `<button type="button" class="cs-ctx-item" data-action="${child.id}" role="menuitem">${
            child.icon ? iconHtml(child.icon, "hub-icon hub-icon--sm") : ""
          }<span>${escapeHtml(child.label)}</span></button>`
      )
      .join("");
    return `<div class="cs-ctx-submenu" data-submenu="${escapeHtml(action.id)}">
      <button type="button" class="cs-ctx-item cs-ctx-item--sub" data-submenu-toggle="${escapeHtml(action.id)}" aria-haspopup="true">
        ${action.icon ? iconHtml(action.icon, "hub-icon hub-icon--sm") : ""}
        <span>${escapeHtml(action.label ?? "")}</span>
        ${iconHtml("chevronRight", "hub-icon hub-icon--sm cs-ctx-chevron")}
      </button>
      <div class="cs-ctx-flyout" role="menu" hidden>${childHtml}</div>
    </div>`;
  }

  const disabled = action.disabled ? " disabled" : "";
  const danger = action.danger ? " is-danger" : "";
  const key = action.keyHint
    ? `<span class="cs-ctx-key">${escapeHtml(action.keyHint)}</span>`
    : "";
  return `<button type="button" class="cs-ctx-item${danger}" data-action="${action.id}" role="menuitem"${disabled}>
    ${action.icon ? iconHtml(action.icon, "hub-icon hub-icon--sm") : ""}
    <span>${escapeHtml(action.label ?? "")}</span>
    ${key}
  </button>`;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function bindSubmenus(root) {
  root.querySelectorAll("[data-submenu-toggle]").forEach((btn) => {
    const wrap = btn.closest(".cs-ctx-submenu");
    const flyout = wrap?.querySelector(".cs-ctx-flyout");
    if (!flyout) return;
    const open = () => {
      root.querySelectorAll(".cs-ctx-flyout").forEach((f) => {
        if (f !== flyout) f.hidden = true;
      });
      flyout.hidden = false;
      const rect = flyout.getBoundingClientRect();
      if (rect.right > window.innerWidth - 8) {
        flyout.classList.add("is-left");
      } else {
        flyout.classList.remove("is-left");
      }
    };
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (flyout.hidden) open();
      else flyout.hidden = true;
    });
    wrap?.addEventListener("mouseenter", () => {
      if (!isMobile()) open();
    });
  });
}

function isMobile() {
  return window.matchMedia("(max-width: 768px)").matches;
}

/**
 * @param {{ x: number; y: number; title?: string; actions: CtxAction[]; onAction: (id: string) => void }} opts
 */
export function openExplorerContextMenu(opts) {
  const menu = ensureMenu();
  const { x, y, title, actions, onAction } = opts;

  const head = title
    ? `<p class="cs-ctx-head">${escapeHtml(title)}</p>`
    : "";
  menu.innerHTML = `${head}${actions.map((a) => renderAction(a)).join("")}`;

  menu.hidden = false;
  menu.style.visibility = "hidden";
  menu.style.left = "0";
  menu.style.top = "0";

  const rect = menu.getBoundingClientRect();
  const pad = 8;
  let left = x;
  let top = y;
  if (left + rect.width > window.innerWidth - pad) left = window.innerWidth - rect.width - pad;
  if (top + rect.height > window.innerHeight - pad) top = window.innerHeight - rect.height - pad;
  menu.style.left = `${Math.max(pad, left)}px`;
  menu.style.top = `${Math.max(pad, top)}px`;
  menu.style.visibility = "";

  bindSubmenus(menu);

  menu.querySelectorAll("[data-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      onAction(btn.dataset.action);
      hideExplorerContextMenu();
    });
  });

  removeOutsideHandler();
  outsideHandler = (e) => {
    if (e.type === "keydown" && e.key !== "Escape") return;
    if (e.type === "pointerdown" && menu.contains(e.target)) return;
    hideExplorerContextMenu();
  };
  document.addEventListener("pointerdown", outsideHandler, true);
  document.addEventListener("keydown", outsideHandler, true);
}