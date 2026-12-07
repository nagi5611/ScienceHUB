/* ============================================================
   ModelingLoader — モデリング待機アニメーション
   断面スライスがリング状に立ち上がり → 中央へ収束 → ✓
   参照デザイン: mt-loading.css / mt-loading.js（円環カード）
   位置・不透明度は rAF がインラインで駆動（停止位置に依存しない）
   ============================================================ */
(function () {
  "use strict";

  const SLICES = 12;
  const DUR_IN = 520;      // スライス登場
  const DUR_COLLAPSE = 620;
  const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STAGES = {
    "image-to-3d": {
      no: 1, of: 3, tag: "image-to-3d",
      title: "シルエットを読み取っています",
      sub: "画像の輪郭から立体の下地をつくります"
    },
    "print-analyze": {
      no: 2, of: 3, tag: "print-analyze",
      title: "印刷できるかを解析しています",
      sub: "壁の厚み・浮き・穴あきを確認します"
    },
    "print-repair": {
      no: 3, of: 3, tag: "print-repair",
      title: "メッシュを修復しています",
      sub: "穴を塞ぎ、面の向きをそろえます"
    },
    single: {
      no: 1, of: 1, tag: "image-to-3d",
      title: "モデルを組み立てています",
      sub: "面とテクスチャを整えています"
    }
  };

  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

  function make(tag, cls, html) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  class ModelingLoader {
    constructor(host, opts = {}) {
      this.host = host;
      this.opts = opts;
      this.stageKey = "";
      this.pct = 0;
      this.done = false;
      this.raf = null;
      this.parts = [];     // 各スライスの状態
      this.collapseStart = 0;
      this.markT = 0;
      this.build();
    }

    build() {
      const h = this.host;
      h.innerHTML = "";
      h.classList.add("ml");
      if (this.opts.fullscreen) h.classList.add("is-full");

      const stage = make("div", "ml-stage");
      this.stage = stage;
      stage.append(make("div", "ml-rings"));
      const spin = make("div", "ml-spin");
      this.spin = spin;
      stage.append(spin);

      for (let i = 0; i < SLICES; i++) {
        const blade = make("div", "ml-blade");
        blade.style.setProperty("--a", (i * (360 / SLICES)) + "deg");
        const slice = make("div", "ml-slice");
        blade.append(slice);
        spin.append(blade);
        this.parts.push({
          blade, slice,
          appear: 0,        // 0..1
          target: 0,        // 目標（進捗で決まる）
          at: -1e9,         // 登場開始時刻
          active: false
        });
      }

      const mark = make("div", "ml-mark", "<i>✓</i>");
      this.mark = mark;
      stage.append(mark);

      const desc = make("div", "ml-desc");
      desc.innerHTML =
        `<span class="ml-pill">STEP <b>01</b><em>/</em>01</span>` +
        `<h2 class="ml-t">準備しています</h2>` +
        `<p class="ml-sub">数秒で始まります</p>`;
      this.desc = desc;
      this.pill = desc.querySelector(".ml-pill");
      this.title = desc.querySelector(".ml-t");
      this.sub = desc.querySelector(".ml-sub");

      const foot = make("div", "ml-foot");
      foot.innerHTML = `<span class="ml-bar"><i></i></span><span class="ml-pct">0%</span>`;
      this.bar = foot.querySelector(".ml-bar");
      this.barFill = foot.querySelector(".ml-bar i");
      this.pctEl = foot.querySelector(".ml-pct");

      h.append(stage, desc, foot);
      this.commit();
    }

    /* ── 描画：確定値を直接書く ────────────────── */
    commit() {
      this.parts.forEach((p, i) => {
        const shown = p.target === 1;
        setTimeout(() => {
          p.slice.style.opacity = shown ? "1" : "0";
          p.slice.style.transform = `scale(${shown ? 1 : 0.42})`;
        }, this.collapsed ? 0 : i * 26);
      });
      this.mark.firstElementChild.style.transform = this.done ? "scale(1)" : "scale(0)";
      this.mark.firstElementChild.style.opacity = this.done ? "1" : "0";
    }

    collapse(done) {
      this.collapsed = true;
      this.parts.forEach((p, i) => {
        setTimeout(() => {
          p.blade.style.transform = "rotate(0deg) translateY(0)";
          p.slice.style.transform = "scale(.06)";
          p.slice.style.opacity = "0";
        }, i * 18);
      });
      setTimeout(() => {
        this.collapsed = false;
        this.stage.classList.add("is-done");
        this.done = true;
        this.mark.firstElementChild.style.transform = "scale(1)";
        this.mark.firstElementChild.style.opacity = "1";
        done && done();
      }, REDUCED ? 0 : 560);
    }

    /* ── 公開 API ─────────────────────────── */
    setRetry(fn) { this.onRetry = fn; }

    bumpDesc() {
      this.desc.classList.remove("swap");
      void this.desc.offsetWidth;
      this.desc.classList.add("swap");
    }

    setStage(key, pct) {
      const st = STAGES[key] || STAGES.single;
      if (this.stageKey !== key) {
        this.stageKey = key;
        this.pill.innerHTML =
          `STEP <b>${String(st.no).padStart(2, "0")}</b><em>/</em>${String(st.of).padStart(2, "0")}`;
        this.title.textContent = st.title;
        this.sub.textContent = st.sub;
        this.bumpDesc();
      }
      if (pct != null) this.setProgress(pct);
    }

    setProgress(pct) {
      const p = Math.max(0, Math.min(100, Number(pct) || 0));
      this.pct = p;
      this.barFill.style.width = p + "%";
      if (this.pctEl) this.pctEl.textContent = p >= 100 ? "100%" : Math.round(p) + "%";

      const filled = p >= 100 ? SLICES : Math.floor((p / 100) * SLICES);
      this.parts.forEach((part, i) => {
        const shouldIn = i < filled;
        const changed = (shouldIn ? 1 : 0) !== part.target;
        part.target = shouldIn ? 1 : 0;
        part.active = shouldIn && i === filled - 1 && p < 100;
        part.slice.classList.toggle("is-active", part.active);
        if (changed && !this.collapsed) {
          setTimeout(() => {
            part.slice.style.opacity = shouldIn ? "1" : "0";
            part.slice.style.transform = `scale(${shouldIn ? 1 : 0.42})`;
          }, i * 22);
        }
      });
    }

    setMessage(text) {
      if (text && this.sub && this.sub.textContent !== text) {
        this.sub.textContent = text;
        this.bumpDesc();
      }
    }

    finish(title, sub) {
      if (this.done) return;
      this.done = true;
      this.setProgress(100);
      this.parts.forEach((p) => {
        p.active = false;
        p.slice.classList.remove("is-active");
      });
      this.bar.classList.add("ok");
      this.pctEl.textContent = "100%";

      // 一瞬ためてから収束
      setTimeout(() => {
        this.stage.classList.add("is-still");
        this.collapse(() => {
          this.pill.innerHTML = `<span class="ml-ok"><i>✓</i>完了</span>`;
          this.title.textContent = title || "モデルができました";
          this.sub.textContent = sub || "プレビューで確認できます";
          this.bumpDesc();
          if (this.opts.onDone) this.opts.onDone();
        });
      }, REDUCED ? 0 : 220);
    }

    fail(msg) {
      this.done = true;
      this.host.classList.add("is-failed");
      this.stage.classList.add("is-still");
      this.parts.forEach((p) => p.slice.classList.remove("is-active"));
      this.pill.innerHTML = `<span class="ml-ok bad"><i>!</i>失敗</span>`;
      this.title.textContent = "生成できませんでした";
      this.sub.textContent = "";
      this.bumpDesc();

      const card = make("div", "ml-errcard",
        `<b>ERROR</b>${msg || "原因が返ってきませんでした。時間をおいてもう一度試してください。"}`);
      this.desc.append(card);
      if (this.onRetry) {
        const btn = make("button", "ml-retry", "もう一度試す");
        btn.type = "button";
        btn.addEventListener("click", this.onRetry);
        this.desc.append(btn);
      }
    }

    reset() {
      this.done = false;
      this.collapsed = false;
      this.collapseStart = 0;
      this.markT = 0;
      this.host.classList.remove("is-failed");
      this.stage.classList.remove("is-still", "is-done");
      this.bar.classList.remove("ok");
      this.pctEl.textContent = "0%";
      this.barFill.style.width = "0%";
      this.parts.forEach((p) => {
        p.target = 0;
        p.active = false;
        p.blade.style.transform = "";
        p.slice.classList.remove("is-active");
        p.slice.style.opacity = "0";
        p.slice.style.transform = "scale(.42)";
      });
      const el = this.mark.firstElementChild;
      el.style.transform = "scale(0)";
      el.style.opacity = "0";
      this.desc.querySelector(".ml-errcard")?.remove();
      this.desc.querySelector(".ml-retry")?.remove();
      this.stageKey = "";
      this.pct = 0;
    }

    destroy() {
      this.host.innerHTML = "";
    }
  }

  window.ModelingLoader = ModelingLoader;
  window.ModelingLoader.STAGES = STAGES;
})();
