/**
 * 大容量ダウンロード中の画面下部ステータス（準備〜転送中の可視化）
 */

let bannerEl = null;
let activeCount = 0;

/** 大容量ダウンロードバナーを表示 */
export function largeDownloadBannerEnter(message) {
  activeCount += 1;
  if (!bannerEl) {
    bannerEl = document.createElement("div");
    bannerEl.className = "cs-large-download-banner";
    bannerEl.setAttribute("role", "status");
    bannerEl.setAttribute("aria-live", "polite");
    bannerEl.innerHTML =
      '<span class="cs-large-download-banner-spinner" aria-hidden="true"></span>' +
      '<span class="cs-large-download-banner-text"></span>';
    document.body.appendChild(bannerEl);
  }
  const text = bannerEl.querySelector(".cs-large-download-banner-text");
  if (text) text.textContent = message;
  bannerEl.hidden = false;
}

/** 大容量ダウンロードバナーを非表示 */
export function largeDownloadBannerLeave() {
  activeCount = Math.max(0, activeCount - 1);
  if (activeCount === 0 && bannerEl) {
    bannerEl.hidden = true;
  }
}

/** バナー文言だけ更新 */
export function largeDownloadBannerUpdate(message) {
  if (!bannerEl || bannerEl.hidden) return;
  const text = bannerEl.querySelector(".cs-large-download-banner-text");
  if (text) text.textContent = message;
}