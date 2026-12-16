/* ModelingLoader — ワールド編集ローディング（8枚カード円環）を RUNA-3D 用に適応 */
(function () {
  "use strict";

  const N = 8;
  const COLORS = [
    "#c8102e",
    "#f4dd8c",
    "#e85d04",
    "#7cc1f0",
    "#a9e6a1",
    "#7fe0c8",
    "#e6d8c6",
    "#e5b4f3",
  ];
  const PROGRESS_LABELS = [
    "画像を送信しています",
    "シルエットを推定しています",
    "ベースの形状を生成しています",
    "面の流れを整えています",
    "UVを展開しています",
    "テクスチャを処理しています",
    "GLBに書き出しています",
    "仕上げています",
  ];
  const COLLAPSE_GAP_MS = 85;
  const REVEAL_GAP_MS = 95;
  const REDUCED =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const STAGES = {
    "image-to-3d": {
      no: 1,
      of: 3,
      title: "シルエットを読み取っています",
      sub: "画像の輪郭から立体の下地をつくります",
    },
    "multi-image-to-3d": {
      no: 1,
      of: 3,
      title: "複数視点から立体を推定しています",
      sub: "Multi-Image で形状を統合しています",
    },
    "print-analyze": {
      no: 2,
      of: 3,
      title: "印刷できるかを解析しています",
      sub: "壁の厚み・浮き・穴あきを確認します",
    },
    "print-repair": {
      no: 3,
      of: 3,
      title: "メッシュを修復しています",
      sub: "穴を塞ぎ、面の向きをそろえます",
    },
    single: {
      no: 1,
      of: 1,
      title: "モデルを組み立てています",
      sub: "面とテクスチャを整えています",
    },
    "uv-unwrap": {
      no: 1,
      of: 1,
      title: "UVを展開しています",
      sub: "テクスチャ用のレイアウトを整えています",
    },
    retexture: {
      no: 1,
      of: 1,
      title: "AIテクスチャを適用しています",
      sub: "質感を再生成しています",
    },
  };

  function make(tag, cls, html) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function wait(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  class ModelingLoader {
    constructor(host, opts = {}) {
      this.host = host;
      this.opts = opts;
      this.stageKey = "";
      this.pct = 0;
      this.done = false;
      this.slots = [];
      this.collapsing = false;
      this.revealedIndex = -1;
      this.targetIndex = -1;
      this.activeCardIndex = -1;
      this.revealTimer = null;
      this.revealRunning = false;
      this.build();
      this.fit();
      this._onResize = () => this.fit();
      window.addEventListener("resize", this._onResize);
    }

    build() {
      const h = this.host;
      h.innerHTML = "";
      h.classList.add("ml");

      const wrap = make("div", "ml-stage-wrap");
      const stage = make("div", "ml-stage");
      this.stage = stage;
      stage.append(make("div", "ml-mark", "<i>✓</i>"));

      COLORS.forEach((color, i) => {
        const slot = make("div", "ml-slot");
        slot.style.setProperty("--a", i * 45 + "deg");
        slot.innerHTML = `<div class="ml-card" style="background:${color}"></div>`;
        stage.append(slot);
        this.slots.push(slot);
      });
      wrap.append(stage);

      const desc = make("div", "ml-desc");
      desc.innerHTML =
        '<span class="ml-pill">STEP <b>01</b><em>/</em>08</span>' +
        '<h2 class="ml-t">準備しています</h2>' +
        '<p class="ml-sub">数秒で始まります</p>';
      this.desc = desc;
      this.pill = desc.querySelector(".ml-pill");
      this.title = desc.querySelector(".ml-t");
      this.sub = desc.querySelector(".ml-sub");

      const foot = make("div", "ml-foot");
      foot.innerHTML = '<span class="ml-bar"><i></i></span><span class="ml-pct">0%</span>';
      this.barFill = foot.querySelector(".ml-bar i");

      h.append(wrap, desc, foot);
    }

    fit() {
      if (!this.stage) return;
      const host = this.host.getBoundingClientRect();
      const max = Math.min(host.width - 24, host.height - 120, 420);
      const s = Math.max(0.55, Math.min(1, max / 420));
      this.stage.style.transform = "scale(" + s.toFixed(4) + ")";
    }

    bumpDesc() {
      this.host.classList.remove("desc-swap");
      void this.desc.offsetWidth;
      this.host.classList.add("desc-swap");
    }

    cardProgressForStage(key, pct) {
      if (key === "print-analyze") {
        return Math.max(0, Math.min(100, ((pct - 80) / 10) * 100));
      }
      if (key === "print-repair") {
        return Math.max(0, Math.min(100, ((pct - 90) / 10) * 100));
      }
      return pct;
    }

    indexFromProgress(cardPct) {
      if (cardPct >= 100) return N - 1;
      return Math.min(N - 1, Math.max(0, Math.floor((cardPct / 100) * N)));
    }

    resetCardReveal() {
      if (this.revealTimer != null) {
        clearTimeout(this.revealTimer);
        this.revealTimer = null;
      }
      this.revealRunning = false;
      this.revealedIndex = -1;
      this.targetIndex = -1;
      this.activeCardIndex = -1;
      this.slots.forEach((s) => s.classList.remove("in", "is-active"));
      this.barFill.style.width = "0%";
    }

    applyCardVisuals() {
      const active = this.activeCardIndex;
      this.slots.forEach((slot, k) => {
        slot.classList.toggle("in", k <= this.revealedIndex);
        slot.classList.toggle(
          "is-active",
          k === active && this.pct < 100 && !this.done
        );
      });
      const barPct =
        this.revealedIndex < 0
          ? 0
          : this.revealedIndex >= N - 1
            ? 100
            : ((this.revealedIndex + 1) / N) * 100;
      this.barFill.style.width = barPct.toFixed(1) + "%";
    }

    pumpReveal() {
      if (this.done || this.collapsing) {
        this.revealRunning = false;
        return;
      }
      if (this.revealedIndex >= this.targetIndex) {
        this.applyCardVisuals();
        this.revealRunning = false;
        return;
      }
      this.revealRunning = true;
      const step = () => {
        if (this.done || this.collapsing) {
          this.revealRunning = false;
          return;
        }
        if (this.revealedIndex < this.targetIndex) {
          this.revealedIndex += 1;
          this.applyCardVisuals();
        }
        if (this.revealedIndex < this.targetIndex) {
          if (REDUCED) {
            step();
          } else {
            this.revealTimer = setTimeout(step, REVEAL_GAP_MS);
          }
        } else {
          this.revealRunning = false;
        }
      };
      step();
    }

    setCardsFromProgress(p) {
      const cardP = this.cardProgressForStage(this.stageKey, p);
      const idx = this.indexFromProgress(cardP);
      this.activeCardIndex = idx;
      this.targetIndex = Math.max(this.targetIndex, idx);
      if (!this.stageKey && this.title) {
        this.title.textContent = PROGRESS_LABELS[idx] || PROGRESS_LABELS[0];
      }
      if (REDUCED) {
        this.revealedIndex = this.targetIndex;
        this.applyCardVisuals();
        return;
      }
      if (!this.revealRunning) this.pumpReveal();
      else this.applyCardVisuals();
    }

    setStage(key, pct) {
      const st = STAGES[key] || STAGES.single;
      if (this.stageKey !== key) {
        this.stageKey = key;
        this.resetCardReveal();
        this.pill.innerHTML = `STEP <b>${String(st.no).padStart(2, "0")}</b><em>/</em>${String(st.of).padStart(2, "0")}`;
        this.title.textContent = st.title;
        this.sub.textContent = st.sub;
        this.bumpDesc();
      }
      if (pct != null) this.setProgress(pct);
    }

    setProgress(pct) {
      const p = Math.max(0, Math.min(100, Number(pct) || 0));
      this.pct = p;
      if (!this.collapsing) this.setCardsFromProgress(p);
    }

    setMessage(text) {
      if (text && this.sub && this.sub.textContent !== text) {
        this.sub.textContent = text;
        this.bumpDesc();
      }
    }

    async collapseToMark() {
      this.collapsing = true;
      this.slots.forEach((s) => s.classList.remove("is-active"));
      if (REDUCED) {
        this.slots.forEach((s) => s.classList.add("is-gone"));
        this.stage.classList.add("is-collapsed");
        return;
      }
      for (let i = 0; i < N; i++) {
        this.slots[i].classList.add("is-gone");
        await wait(COLLAPSE_GAP_MS);
      }
      await wait(420);
      this.stage.classList.add("is-collapsed");
      await wait(240);
    }

    finish(title, sub) {
      if (this.done) return;
      this.done = true;
      this.setProgress(100);
      this.barFill.parentElement.classList.add("ok");

      const doneTitle = title || "モデルができました";
      const doneSub = sub || "プレビューで確認できます";

      setTimeout(async () => {
        await this.collapseToMark();
        this.pill.innerHTML = '<span class="ml-ok"><i>✓</i>完了</span>';
        this.title.textContent = doneTitle;
        this.sub.textContent = doneSub;
        this.bumpDesc();
        if (this.opts.onDone) this.opts.onDone();
      }, REDUCED ? 0 : 160);
    }

    fail(msg) {
      this.done = true;
      if (this.revealTimer != null) {
        clearTimeout(this.revealTimer);
        this.revealTimer = null;
      }
      this.revealRunning = false;
      this.host.classList.add("is-failed");
      this.slots.forEach((s) => s.classList.remove("is-active"));
      this.pill.innerHTML = '<span class="ml-ok bad"><i>!</i>失敗</span>';
      this.title.textContent = "生成できませんでした";
      this.sub.textContent = "";
      this.bumpDesc();

      const card = make(
        "div",
        "ml-errcard",
        `<b>ERROR</b>${msg || "原因が返ってきませんでした。時間をおいてもう一度試してください。"}`
      );
      this.desc.append(card);
      if (this.onRetry) {
        const btn = make("button", "ml-retry", "もう一度試す");
        btn.type = "button";
        btn.addEventListener("click", this.onRetry);
        this.desc.append(btn);
      }
    }

    setRetry(fn) {
      this.onRetry = fn;
    }

    reset() {
      this.done = false;
      this.collapsing = false;
      this.stageKey = "";
      this.pct = 0;
      this.host.classList.remove("is-failed");
      this.stage.classList.remove("is-collapsed");
      this.barFill.parentElement.classList.remove("ok");
      this.resetCardReveal();
      this.slots.forEach((s) => s.classList.remove("is-gone"));
      this.desc.querySelector(".ml-errcard")?.remove();
      this.desc.querySelector(".ml-retry")?.remove();
      this.pill.innerHTML = 'STEP <b>01</b><em>/</em>08';
      this.title.textContent = "準備しています";
      this.sub.textContent = "数秒で始まります";
    }

    destroy() {
      if (this.revealTimer != null) clearTimeout(this.revealTimer);
      window.removeEventListener("resize", this._onResize);
      this.host.innerHTML = "";
    }
  }

  window.ModelingLoader = ModelingLoader;
  window.ModelingLoader.STAGES = STAGES;
})();