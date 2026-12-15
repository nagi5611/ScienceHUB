/**
 * ScienceHUB ストロークアイコン（hub-icon / デザインハンドオフ準拠）
 */

const NS = "http://www.w3.org/2000/svg";

/** @type {Record<string, string>} */
const ICON_INNER = {
  gauge: '<path d="M3 17a9 9 0 1 1 18 0"/><path d="M12 13l4-3.5"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.4"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.4"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.4"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.4"/>',
  rows: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  columns:
    '<rect x="3.5" y="4.5" width="17" height="15" rx="1.6"/><path d="M3.5 9.5h17M9.5 9.5v10"/>',
  arrowLeft: '<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>',
  arrowRight: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
  arrowUp: '<path d="M12 19V5"/><path d="M6 11l6-6 6 6"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 6.3"/><path d="M20 5v6h-6"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  chevronDown: '<path d="M6 9.5l6 6 6-6"/>',
  chevronRight: '<path d="M9.5 6l6 6-6 6"/>',
  chevronUp: '<path d="M6 14.5l6-6 6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  folderPlus:
    '<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h4l1.6 2h6.4A1.5 1.5 0 0 1 18 9.5v1"/><path d="M3 9.5V18a1.5 1.5 0 0 0 1.5 1.5h7"/><path d="M17.5 14v6M14.5 17h6"/>',
  upload: '<path d="M12 16V4"/><path d="M7 9l5-5 5 5"/><path d="M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16"/>',
  uploadFolder:
    '<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h4l1.6 2h5.4A1.5 1.5 0 0 1 17 9.5v3"/><path d="M3 9.5V18a1.5 1.5 0 0 0 1.5 1.5H10"/><path d="M16 20v-5"/><path d="M13.5 17.5L16 15l2.5 2.5"/>',
  download:
    '<path d="M12 4v12"/><path d="M7 11l5 5 5-5"/><path d="M4 17v1.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V17"/>',
  trash:
    '<path d="M4 7h16"/><path d="M9.5 7V5.2A1.2 1.2 0 0 1 10.7 4h2.6a1.2 1.2 0 0 1 1.2 1.2V7"/><path d="M6.5 7l.8 12a1.5 1.5 0 0 0 1.5 1.4h6.4a1.5 1.5 0 0 0 1.5-1.4L17.5 7"/>',
  share:
    '<circle cx="17.5" cy="6" r="2.5"/><circle cx="6.5" cy="12" r="2.5"/><circle cx="17.5" cy="18" r="2.5"/><path d="M8.8 10.8l6.4-3.5M8.8 13.2l6.4 3.5"/>',
  link: '<path d="M10 13.8a3.5 3.5 0 0 0 4.9 0l2.8-2.8a3.5 3.5 0 0 0-4.9-4.9l-1 1"/><path d="M14 10.2a3.5 3.5 0 0 0-4.9 0L6.3 13a3.5 3.5 0 0 0 4.9 4.9l1-1"/>',
  rename:
    '<path d="M4 20h4.6L20 8.6a2 2 0 0 0 0-2.8l-1.8-1.8a2 2 0 0 0-2.8 0L4 15.4V20z"/><path d="M14.5 6.5l3 3"/>',
  sort: '<path d="M7 4v16"/><path d="M4 17l3 3 3-3"/><path d="M14 8h6M14 12h4M14 16h2"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5"/><circle cx="12" cy="8" r="0.9" fill="currentColor" stroke="none"/>',
  more: '<circle cx="5.5" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="18.5" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
  check: '<path d="M4.5 12.5l5 5 10-11"/>',
  folder:
    '<path d="M3 7.6A1.6 1.6 0 0 1 4.6 6h3.9l1.7 2.1h8.2A1.6 1.6 0 0 1 20 9.7v7.7A1.6 1.6 0 0 1 18.4 19H4.6A1.6 1.6 0 0 1 3 17.4V7.6z"/>',
  folderOpen:
    '<path d="M3 17.4V7.6A1.6 1.6 0 0 1 4.6 6h3.9l1.7 2.1h6.2A1.6 1.6 0 0 1 18 9.7v1.3"/><path d="M3.4 17.6l2-5.4a1.6 1.6 0 0 1 1.5-1h13a1 1 0 0 1 .95 1.3l-1.8 5.4a1.6 1.6 0 0 1-1.5 1.1H4.4a1 1 0 0 1-1-1.4z"/>',
  harddrive:
    '<rect x="3" y="4.5" width="18" height="15" rx="2"/><path d="M3 13.5h18"/><circle cx="7" cy="16.5" r="0.9" fill="currentColor" stroke="none"/><circle cx="10.2" cy="16.5" r="0.9" fill="currentColor" stroke="none"/>',
  users:
    '<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19.5a5.6 5.6 0 0 1 11 0"/><path d="M16.2 6.2a3 3 0 0 1 .3 5.9"/><path d="M17.4 14.6a5.3 5.3 0 0 1 3.1 4.9"/>',
  globe:
    '<circle cx="12" cy="12" r="8.5"/><path d="M3.6 9.5h16.8M3.6 14.5h16.8"/><path d="M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5S14.4 18.2 12 20.5C9.6 18.2 8.4 15.3 8.4 12S9.6 5.8 12 3.5z"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.2 2"/>',
  star: '<path d="M12 4l2.4 5 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4L4.2 9.8 9.6 9z"/>',
  restore: '<path d="M4 11a8 8 0 1 1 2.4 6.4"/><path d="M4 5v6h6"/>',
  ai: '<path d="M12 3.5l1.8 4.4 4.4 1.8-4.4 1.8L12 15.9l-1.8-4.4L5.8 9.7l4.4-1.8z"/><path d="M17.5 15.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/>',
  clipboard:
    '<rect x="5.5" y="5" width="13" height="16" rx="2"/><path d="M9 5V3.8A1.3 1.3 0 0 1 10.3 2.5h3.4A1.3 1.3 0 0 1 15 3.8V5"/>',
  cut: '<circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="18" r="2.5"/><path d="M8.4 16.2L18 4M15.6 16.2L6 4"/>',
  duplicate:
    '<rect x="8.5" y="3.5" width="12" height="12" rx="1.8"/><path d="M15.5 18.5v.6a1.4 1.4 0 0 1-1.4 1.4H5.9a1.4 1.4 0 0 1-1.4-1.4V10a1.4 1.4 0 0 1 1.4-1.4h.6"/>',
  moveTo:
    '<path d="M3 7.6A1.6 1.6 0 0 1 4.6 6h3.9l1.7 2.1h8.2A1.6 1.6 0 0 1 20 9.7v7.7A1.6 1.6 0 0 1 18.4 19H4.6A1.6 1.6 0 0 1 3 17.4V7.6z"/><path d="M10 13h6M14 10.5l2.5 2.5L14 15.5"/>',
  sidebar:
    '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M14.5 4.5v15"/>',
  alert: '<path d="M12 4.5l8.5 15H3.5z"/><path d="M12 10v4.5"/><circle cx="12" cy="17" r="0.9" fill="currentColor" stroke="none"/>',
  file: '<path d="M6 3.5h7L18.5 9v11.5A1 1 0 0 1 17.5 21h-11a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z"/><path d="M13 3.5V9h5.5"/>',
};

/**
 * @param {string} name
 * @param {string} [className]
 * @param {number} [strokeWidth]
 */
export function iconHtml(name, className = "hub-icon", strokeWidth = 1.7) {
  const inner = ICON_INNER[name] || ICON_INNER.file;
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${inner}</svg>`;
}

/**
 * @param {string} name
 * @param {string} [className]
 */
export function createIcon(name, className = "hub-icon") {
  const wrap = document.createElement("span");
  wrap.innerHTML = iconHtml(name, className);
  return wrap.firstElementChild;
}