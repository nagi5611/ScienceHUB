/**
 * 削除（ごみ箱移動）中の進捗バナーとオーバーレイ
 */

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** 削除進捗 UI */
export function createDeleteProgress() {
  const main = document.getElementById("cs-drop-zone");
  const banner = document.getElementById("cs-delete-banner");
  const bar = document.getElementById("cs-delete-banner-bar");
  const bannerLabel = document.getElementById("cs-delete-banner-label");
  const overlay = document.getElementById("cs-delete-overlay");
  const overlayLabel = document.getElementById("cs-delete-overlay-label");
  const overlayDetail = document.getElementById("cs-delete-overlay-detail");
  const legacy = document.getElementById("cs-delete-progress");

  function setVisible(el, visible) {
    if (!el) return;
    if (visible) el.removeAttribute("hidden");
    else el.setAttribute("hidden", "");
  }

  return {
    /** @param {number} total */
    start(total) {
      setVisible(legacy, false);
      setVisible(banner, true);
      setVisible(overlay, true);
      main?.classList.add("is-delete-busy");
      main?.setAttribute("aria-busy", "true");
      if (bar) bar.style.width = "0%";
      if (bannerLabel) {
        bannerLabel.textContent =
          total > 1 ? `ごみ箱に移動中… 0/${total} 件` : "ごみ箱に移動中…";
      }
      if (overlayLabel) overlayLabel.textContent = "ごみ箱に移動中…";
      if (overlayDetail) overlayDetail.textContent = "";
    },

    /**
     * @param {number} done
     * @param {number} total
     * @param {string} [currentName]
     */
    update(done, total, currentName = "") {
      const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
      if (bar) bar.style.width = `${pct}%`;
      if (bannerLabel) {
        bannerLabel.textContent =
          total > 1
            ? `ごみ箱に移動中… ${done}/${total} 件（${pct}%）`
            : `ごみ箱に移動中…（${pct}%）`;
      }
      if (overlayDetail) {
        overlayDetail.innerHTML = currentName
          ? `処理中: <span class="cs-delete-current-name">${escapeHtml(currentName)}</span>`
          : "";
      }
    },

    finish() {
      if (bar) bar.style.width = "100%";
      if (bannerLabel) bannerLabel.textContent = "完了しました";
      window.setTimeout(() => {
        setVisible(banner, false);
        setVisible(overlay, false);
        main?.classList.remove("is-delete-busy");
        main?.removeAttribute("aria-busy");
        if (bar) bar.style.width = "0%";
      }, 400);
    },

    fail() {
      setVisible(banner, false);
      setVisible(overlay, false);
      main?.classList.remove("is-delete-busy");
      main?.removeAttribute("aria-busy");
      if (bar) bar.style.width = "0%";
    },
  };
}