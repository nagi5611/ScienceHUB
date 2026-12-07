/* ScienceHUB 3Dスタジオ — UI
   POST /api/meshy/generate (FormData) -> {jobId}
   POST /api/meshy/jobs/:jobId/print-fix -> job JSON（生成後の印刷修正）
   GET  /api/meshy/jobs/:jobId -> {status, progress, message, glbUrl?, previewGlbUrl?, thumbnailUrl?, error?} */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const DEMO_GLB = 'assets/demo-model.glb';

  const S = {
    file: null, fileUrl: null, mode: 'print', topoChip: 'standard',
    jobId: null, busy: false, result: null,
    startedAt: 0, elapsedTimer: null, pollTimer: null,
    simulate: false, stage: 'single', lastPct: 0, loader: null
  };

  const el = {
    form: $('#setupForm'), drop: $('#dropZone'), input: $('#fileInput'),
    fileCard: $('#fileCard'), fileThumb: $('#fileThumb'), fileName: $('#fileName'),
    fileInfo: $('#fileInfo'), fileClear: $('#fileClear'),
    noImage: $('#noImage'), noMode: $('#noMode'), noOpt: $('#noOpt'),
    optModeName: $('#optModeName'), colorChk: $('#printWithColor'),
    tp: $('#texturePrompt'), tpCount: $('#tpCount'), tpState: $('#tpState'),
    pipelineChk: $('#runPrintPipeline'), polyLow: $('#polyLow'), polyUgc: $('#polyUgc'),
    topoSeg: $('#topoSeg'), specGeo: $('#specGeo'), specTex: $('#specTex'), specPost: $('#specPost'),
    submit: $('#submitBtn'), submitLabel: $('#submitLabel'), demoBtn: $('#demoBtn'),
    emptySample: $('#emptySample'), empty: $('#emptyState'),
    genLayer: $('#genLayer'), loaderHost: $('#loaderHost'),
    srcThumb: $('#srcThumb'), srcThumbImg: $('#srcThumbImg'),
    statusPill: $('#statusPill'), statusText: $('#statusText'),
    resetView: $('#resetView'), download: $('#downloadBtn'),
    shadeSeg: $('#shadeSeg'), toneSeg: $('#toneSeg'),
    gridBtn: $('#gridBtn'), spinBtn: $('#spinBtn'),
    stats: $('#stats'), regen: $('#regenBtn'), toast: $('#toast'),
    postToolsPanel: $('#postToolsPanel'), printFixTool: $('[data-post-tool="print-fix"]')
  };

  /* ── toast ── */
  let toastTimer;
  function toast(msg, bold) {
    el.toast.innerHTML = msg + (bold ? `<b>${bold}</b>` : '');
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), 3600);
  }

  const fmtBytes = (b) => b < 1048576 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1048576).toFixed(1)} MB`;
  const pad = (n) => String(n).padStart(2, '0');
  const clock = (ms) => `${pad(Math.floor(ms / 60000))}:${pad(Math.floor(ms / 1000) % 60)}`;

  /* ── image ── */
  const ALLOWED = ['image/jpeg', 'image/png', 'image/webp'];
  const MAX = 20 * 1024 * 1024;

  function setFile(file) {
    if (!file) return;
    if (!ALLOWED.includes(file.type)) return toast('JPG・PNG・WebP のみ対応しています', '形式エラー');
    if (file.size > MAX) return toast(`画像は 20MB までです（選択：${fmtBytes(file.size)}）`, '大きすぎます');
    if (S.fileUrl) URL.revokeObjectURL(S.fileUrl);
    S.file = file;
    S.fileUrl = URL.createObjectURL(file);
    el.fileThumb.src = S.fileUrl;
    el.fileName.textContent = file.name;
    el.fileInfo.textContent = `${fmtBytes(file.size)} ・ ${file.type.replace('image/', '').toUpperCase()}`;
    el.drop.hidden = true;
    el.fileCard.hidden = false;
    el.srcThumbImg.src = S.fileUrl;
    el.srcThumb.hidden = !S.result;
    el.noImage.classList.add('done');
    sync();
  }

  function clearFile() {
    if (S.fileUrl) URL.revokeObjectURL(S.fileUrl);
    S.file = S.fileUrl = null;
    el.input.value = '';
    el.fileCard.hidden = true;
    el.drop.hidden = false;
    el.srcThumb.hidden = true;
    el.fileThumb.removeAttribute('src');
    el.noImage.classList.remove('done');
    sync();
  }

  el.drop.addEventListener('click', (e) => { if (e.target !== el.input) el.input.click(); });
  el.drop.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.input.click(); }
  });
  el.input.addEventListener('change', () => setFile(el.input.files[0]));
  el.fileClear.addEventListener('click', clearFile);

  [el.drop, el.fileCard].forEach((zone) => {
    ['dragenter', 'dragover'].forEach((t) => zone.addEventListener(t, (e) => {
      e.preventDefault(); el.drop.classList.add('over');
    }));
    ['dragleave', 'drop'].forEach((t) => zone.addEventListener(t, (e) => {
      e.preventDefault(); el.drop.classList.remove('over');
    }));
    zone.addEventListener('drop', (e) => {
      const f = e.dataTransfer?.files?.[0];
      if (f) setFile(f);
    });
  });

  /* ── mode ── */
  function setMode(mode) {
    S.mode = mode;
    $$('.mode').forEach((m) => {
      const on = m.dataset.mode === mode;
      m.classList.toggle('on', on);
      m.querySelector('input').checked = on;
    });
    $$('[data-pane]').forEach((p) => { p.hidden = p.dataset.pane !== mode; });
    el.optModeName.textContent = { print: '3Dプリント', lowpoly: 'ローポリ', ugc: 'UGC・小物' }[mode];
    $$('.mode').forEach((m) => {
      const tag = m.querySelector('.mode-tag');
      if (m.dataset.mode === 'lowpoly') tag.textContent = S.topoChip === 'precise' ? 'ML2' : 'ML';
      if (m.dataset.mode === 'print') tag.textContent = el.colorChk.checked ? 'M1C' : 'M1';
    });
    el.noMode.classList.add('done');
    sync();
  }

  $$('.mode').forEach((m) => m.querySelector('input').addEventListener('change', () => setMode(m.dataset.mode)));

  el.colorChk.addEventListener('change', () => {
    const on = el.colorChk.checked;
    el.tp.disabled = !on || S.busy;
    el.tpState.textContent = on ? 'カラー用のテクスチャを生成します' : 'カラーをオンにすると入力できます';
    if (!on) el.tp.value = '';
    updateCount();
    setMode('print');
  });

  function updateCount() { el.tpCount.textContent = `${el.tp.value.length} / 200`; }
  el.tp.addEventListener('input', () => { updateCount(); sync(); });

  $$('#topoSeg button').forEach((b) => b.addEventListener('click', () => {
    if (b.disabled) return;
    S.topoChip = b.dataset.topo;
    $$('#topoSeg button').forEach((x) => x.classList.toggle('on', x === b));
    setMode('lowpoly');
  }));

  el.pipelineChk.addEventListener('change', () => setMode('print'));
  [el.polyLow, el.polyUgc].forEach((i) => i.addEventListener('input', sync));

  /* ── summary ── */
  function sync() {
    const m = S.mode, color = el.colorChk.checked;
    el.specGeo.textContent = m === 'print' ? 'M1'
      : m === 'lowpoly' ? (S.topoChip === 'precise' ? 'ML2' : 'ML')
      : 'MP';

    let tex = '画像から抽出';
    if (m === 'print') tex = color ? 'カラー生成' : 'なし（無テクスチャ）';
    el.specTex.textContent = tex;
    if (m !== 'print') {
      const poly = m === 'lowpoly' ? el.polyLow.value : el.polyUgc.value;
      const t = document.createElement('span');
      t.className = 'tag';
      t.textContent = `${Number(poly) ? Number(poly).toLocaleString('en-US') : 4000} 面`;
      el.specTex.append(t);
    } else if (color) {
      const t = document.createElement('span');
      t.className = 'tag acc';
      t.textContent = el.tp.value.trim() ? '指示あり' : '指示なし';
      el.specTex.append(t);
    }
    el.specPost.textContent = (m === 'print' && el.pipelineChk.checked) ? '解析 → 修復' : 'なし';
    el.noOpt.classList.toggle('done', m !== 'print' || color || el.pipelineChk.checked);
    el.submit.disabled = S.busy || !S.file;
    el.submitLabel.textContent = S.busy ? '生成しています…' : '3Dモデルを生成';
  }

  /* ── status ── */
  function setStatus(kind, text) {
    el.statusPill.className = 'status' + (kind ? ' ' + kind : '');
    el.statusText.textContent = text;
  }

  function canRunPrintFix() {
    return Boolean(S.jobId) && Boolean(S.result) && !S.result.demo && !S.simulate;
  }

  function syncPostTools() {
    const show = Boolean(S.result);
    if (el.postToolsPanel) el.postToolsPanel.hidden = !show;
    if (!el.printFixTool) return;
    const ok = canRunPrintFix() && !S.busy;
    el.printFixTool.disabled = !ok;
    el.printFixTool.setAttribute('aria-disabled', ok ? 'false' : 'true');
  }

  function lockUI(busy) {
    S.busy = busy;
    [el.colorChk, el.pipelineChk, el.polyLow, el.polyUgc].forEach((c) => { c.disabled = busy; });
    el.tp.disabled = busy || !el.colorChk.checked;
    $$('.mode input').forEach((i) => { i.disabled = busy; });
    $$('#topoSeg button').forEach((b) => { b.disabled = busy; });
    el.demoBtn.disabled = busy;
    el.regen.disabled = busy || !S.result;
    el.fileClear.disabled = busy;
    el.submit.dataset.loading = busy ? 'true' : 'false';
    syncPostTools();
    sync();
  }

  function lockViewer(on) {
    [el.resetView, el.gridBtn, el.spinBtn, ...$$('#shadeSeg button'), ...$$('#toneSeg button')]
      .forEach((b) => { b.disabled = !on; });
  }

  function setDownload(url, name) {
    el.download.setAttribute('aria-disabled', 'false');
    el.download.classList.remove('is-disabled');
    el.download.href = url;
    el.download.download = name;
  }

  /* ── loader ── */
  function loader() {
    if (!S.loader) S.loader = new window.ModelingLoader(el.loaderHost);
    return S.loader;
  }

  function showLoader() {
    el.genLayer.classList.remove('is-out');
    el.genLayer.hidden = false;
    el.empty.hidden = true;
  }
  function hideLoader(immediate) {
    if (immediate) { el.genLayer.hidden = true; el.genLayer.classList.remove('is-out'); return; }
    el.genLayer.classList.add('is-out');
    setTimeout(() => {
      el.genLayer.hidden = true;
      el.genLayer.classList.remove('is-out');
    }, 440);
  }

  const elapsedClock = () => {
    const t = Date.now() - S.startedAt;
    return clock(t);
  };

  function startTimer() {
    S.startedAt = Date.now();
    clearInterval(S.elapsedTimer);
    S.elapsedTimer = setInterval(() => {
      if (S.busy) S.loader?.setMessage && null;
    }, 1000);
  }
  function stopTimer() { clearInterval(S.elapsedTimer); }

  /* ── viewer ── */
  let viewerReady = false;
  function ensureViewer() {
    if (viewerReady) return true;
    if (!window.ModelViewer) return false;
    viewerReady = window.ModelViewer.init($('#canvasHost')) !== false;
    return viewerReady;
  }

  function waitForViewer(timeoutMs = 12000) {
    return new Promise((resolve) => {
      if (ensureViewer()) return resolve(true);
      const started = Date.now();
      const tick = () => {
        if (ensureViewer()) return resolve(true);
        if (Date.now() - started >= timeoutMs) return resolve(false);
        requestAnimationFrame(tick);
      };
      tick();
    });
  }

  function previewGlbUrl(result) {
    return result.previewGlbUrl || result.glbUrl;
  }

  el.shadeSeg.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-shade]');
    if (!b || b.disabled) return;
    $$('#shadeSeg button').forEach((x) => x.classList.toggle('on', x === b));
    window.ModelViewer?.setShade(b.dataset.shade);
  });
  el.toneSeg.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-tone]');
    if (!b || b.disabled) return;
    $$('#toneSeg button').forEach((x) => x.classList.toggle('on', x === b));
    window.ModelViewer?.setTone(b.dataset.tone);
  });
  el.gridBtn.addEventListener('click', () => {
    const on = el.gridBtn.getAttribute('aria-pressed') !== 'true';
    el.gridBtn.setAttribute('aria-pressed', String(on));
    el.gridBtn.classList.toggle('is-off', !on);
    window.ModelViewer?.setGrid(on);
  });
  el.spinBtn.addEventListener('click', () => {
    const on = el.spinBtn.getAttribute('aria-pressed') !== 'true';
    el.spinBtn.setAttribute('aria-pressed', String(on));
    el.spinBtn.classList.toggle('is-on', on);
    window.ModelViewer?.setSpin(on);
  });
  el.resetView.addEventListener('click', () => window.ModelViewer?.reset());
  el.download.addEventListener('click', (e) => {
    if (!S.result?.glbUrl) { e.preventDefault(); toast('先にモデルを生成してください'); }
  });

  function renderStats(info, secs) {
    const tri = info ? Math.round(info.tris).toLocaleString('en-US') : '—';
    const vt = info ? info.verts.toLocaleString('en-US') : '—';
    const mats = info ? info.materials : '—';
    el.stats.innerHTML =
      `<div class="stat"><span>ポリゴン</span><b>${tri}<u>${info ? 'tris' : ''}</u></b></div>` +
      `<div class="stat"><span>頂点</span><b>${vt}</b></div>` +
      `<div class="stat"><span>マテリアル</span><b>${mats}</b></div>` +
      `<div class="stat"><span>処理時間</span><b>${secs != null ? secs : '—'}<u>${secs != null ? '秒' : ''}</u></b></div>`;
  }

  async function present(result) {
    stopTimer();
    stopPolling();
    S.busy = false;
    lockUI(false);
    const secs = Math.max(1, Math.round((Date.now() - S.startedAt) / 1000));
    S.result = result;
    setDownload(result.glbUrl, (S.file?.name || 'model').replace(/\.[^.]+$/, '') + '.glb');
    el.srcThumb.hidden = !S.file;
    el.empty.hidden = true;
    loader().finish('モデルができました', 'プレビューで回して確認できます');
    setStatus('ok', '完了');
    renderStats(null, secs);

    const viewUrl = previewGlbUrl(result);
    if (!viewUrl) {
      fail('プレビュー用のモデル URL がありません');
      return;
    }

    const ok = await waitForViewer();
    if (!ok) {
      toast('3Dプレビューを初期化できませんでした。GLBをダウンロードして確認してください。');
      setTimeout(() => hideLoader(), 1500);
      return;
    }
    try {
      const info = await window.ModelViewer.load(viewUrl);
      lockViewer(true);
      el.regen.disabled = false;
      renderStats(info, secs);
      toast('プレビューを表示しました', '完了');
      setTimeout(() => hideLoader(), 1500);
      syncPostTools();
    } catch (err) {
      toast('モデルの読み込みに失敗しました。GLBを保存して確認してください。');
      setTimeout(() => hideLoader(), 1500);
      syncPostTools();
    }
  }

  /* ── polling ── */
  function stopPolling() { clearTimeout(S.pollTimer); S.pollTimer = null; }

  function stageOf(job) {
    const msg = (job.message || '').toLowerCase();
    if (/repair|修復/.test(msg)) return 'print-repair';
    if (/analy/.test(msg) || job.analyze) return 'print-analyze';
    return S.mode === 'print' && el.pipelineChk.checked ? 'image-to-3d' : 'single';
  }

  async function poll() {
    if (S.simulate) return simulateTick();
    try {
      const res = await fetch(`/api/meshy/jobs/${encodeURIComponent(S.jobId)}`, {
        credentials: 'include',
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(`status ${res.status}`);
      const job = await res.json();

      if (job.status === 'succeeded') {
        stopPolling();
        if (!job.glbUrl) throw new Error('glbUrl がレスポンスに含まれていません');
        return present({
          glbUrl: job.glbUrl,
          previewGlbUrl: job.previewGlbUrl,
          thumbnailUrl: job.thumbnailUrl,
        });
      }
      if (job.status === 'failed') return fail(job.error);

      const stage = stageOf(job);
      let pct = Number(job.progress) || 3;
      if (stage !== 'image-to-3d' && stage !== 'single') pct = Math.max(80, S.lastPct);
      S.lastPct = pct;
      loader().setStage(stage, pct);
      if (job.message) loader().setMessage(job.message);
      S.pollTimer = setTimeout(poll, 2000);
    } catch (err) {
      fail(`状況を取得できませんでした（${err.message}）。再読み込みしてやり直してください。`);
    }
  }

  function fail(msg) {
    stopPolling();
    stopTimer();
    S.busy = false;
    lockUI(false);
    setStatus('err', '失敗');
    showLoader();
    loader().fail(msg);
    syncPostTools();
  }

  async function startPrintFix() {
    if (!canRunPrintFix() || S.busy) return;

    S.busy = true;
    S.startedAt = Date.now();
    S.lastPct = 80;
    S.stage = 'print-analyze';
    lockUI(true);
    lockViewer(false);
    showLoader();
    setStatus('running', '印刷修正');
    loader().reset();
    loader().setStage('print-analyze', 2);
    loader().setMessage('印刷修正を開始しています…');
    startTimer();

    try {
      const res = await fetch(
        `/api/meshy/jobs/${encodeURIComponent(S.jobId)}/print-fix`,
        { method: 'POST', credentials: 'include', headers: { Accept: 'application/json' } }
      );
      const ct = res.headers.get('content-type') || '';
      const data = ct.includes('application/json') ? await res.json() : {};
      if (!res.ok) {
        throw new Error(data.error || data.message || `HTTP ${res.status}`);
      }
      if (data.status === 'succeeded') {
        if (!data.glbUrl) throw new Error('glbUrl がレスポンスに含まれていません');
        return present({
          glbUrl: data.glbUrl,
          previewGlbUrl: data.previewGlbUrl,
          thumbnailUrl: data.thumbnailUrl,
        });
      }
      if (data.status === 'failed') {
        return fail(data.error || '印刷修正に失敗しました');
      }
      const stage = stageOf(data);
      let pct = Number(data.progress) || 3;
      if (stage !== 'image-to-3d' && stage !== 'single') pct = Math.max(80, S.lastPct);
      S.lastPct = pct;
      loader().setStage(stage, pct);
      if (data.message) loader().setMessage(data.message);
      S.pollTimer = setTimeout(poll, 1200);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      fail(`印刷修正を開始できませんでした（${msg}）`);
    }
  }

  /* ── simulate (バックエンド無しのプレビュー用) ── */
  const SIM = [
    [6, '画像を送信しています…'], [22, 'シルエットを推定しています…'],
    [40, 'ベースの形状を生成しています…'], [58, '面の流れを整えています…'],
    [72, 'UVを展開しています…'], [84, 'テクスチャを焼き込んでいます…'],
    [94, 'GLBに書き出しています…'], [99, 'まもなく完了します…']
  ];

  function simulateTick() {
    const full = S.mode === 'print' && el.pipelineChk.checked;
    const total = full ? 11000 : 7000;
    const t = Math.min(1, (Date.now() - S.startedAt) / total);
    let stage = full ? 'image-to-3d' : 'single';
    let pct;
    if (full && t > 0.74) { stage = 'print-repair'; pct = 90 + (t - 0.74) / 0.26 * 10; }
    else if (full && t > 0.60) { stage = 'print-analyze'; pct = 80 + (t - 0.60) / 0.14 * 10; }
    else { pct = full ? (t / 0.60) * 80 : t * 100; }

    const msg = stage === 'print-analyze' ? '壁の厚みと浮きを確認しています…'
      : stage === 'print-repair' ? '穴を塞いでいます…'
      : SIM.find((s) => pct <= s[0])?.[1] || '仕上げています…';

    loader().setStage(stage, pct);
    loader().setMessage(msg);
    S.lastPct = pct;

    if (t >= 1) {
      stopPolling();
      return present({ glbUrl: DEMO_GLB, demo: true });
    }
    S.pollTimer = setTimeout(simulateTick, 280);
  }

  /* ── submit ── */
  el.form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (S.busy) return;
    if (!S.file) { el.drop.focus(); return toast('画像を1枚選んでください'); }

    S.result = null;
    S.stage = S.mode === 'print' && el.pipelineChk.checked ? 'image-to-3d' : 'single';
    S.lastPct = 0;
    S.simulate = false;
    S.jobId = null;
    S.loader?.reset();
    showLoader();
    setStatus('running', '生成中');
    lockUI(true);
    setDownload('', '');
    el.download.setAttribute('aria-disabled', 'true');
    el.download.classList.add('is-disabled');
    el.download.removeAttribute('href');
    startTimer();
    loader().setStage(S.stage, 2);
    loader().setMessage('画像を送信しています…');

    const fd = new FormData();
    fd.append('image', S.file, S.file.name);
    fd.append('mode', S.mode);
    if (S.mode === 'print') {
      fd.append('printWithColor', String(el.colorChk.checked));
      fd.append('runPrintPipeline', String(el.pipelineChk.checked));
      if (el.colorChk.checked && el.tp.value.trim()) fd.append('texturePrompt', el.tp.value.trim());
    }
    if (S.mode === 'lowpoly') {
      fd.append(
        'smartTopology',
        S.topoChip === 'precise' ? 'meshy-t2' : 'meshy-t2.5'
      );
      if (el.polyLow.value) fd.append('targetPolycount', el.polyLow.value);
    }
    if (S.mode === 'ugc' && el.polyUgc.value) fd.append('targetPolycount', el.polyUgc.value);

    try {
      const res = await fetch('/api/meshy/generate', {
        method: 'POST',
        body: fd,
        credentials: 'include',
        headers: { Accept: 'application/json' },
      });
      const ct = res.headers.get('content-type') || '';
      const data = ct.includes('application/json') ? await res.json() : {};
      if (!res.ok) {
        throw new Error(data.error || data.message || `HTTP ${res.status}`);
      }
      if (!data.jobId) throw new Error('jobId が返りませんでした');
      S.jobId = data.jobId;
      loader().setMessage('生成サーバーが処理を開始しました…');
      S.pollTimer = setTimeout(poll, 1200);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      fail(`生成を開始できませんでした（${msg}）。ログイン状態を確認してやり直してください。`);
    }
  });

  /* ── sample ── */
  async function loadSample() {
    const ok = ensureViewer();
    if (!ok) return toast('3Dプレビューを読み込めませんでした');
    el.empty.hidden = true;
    try {
      const info = await window.ModelViewer.load(DEMO_GLB);
      lockViewer(true);
      renderStats(info, null);
      setStatus('idle', 'サンプル');
      S.result = { glbUrl: DEMO_GLB, demo: true };
      setDownload(DEMO_GLB, 'demo-model.glb');
      el.regen.disabled = false;
      el.srcThumb.hidden = true;
      syncPostTools();
      toast('サンプルモデルを読み込みました');
    } catch (err) {
      el.empty.hidden = false;
      toast('サンプルモデルの読み込みに失敗しました');
    }
  }

  el.demoBtn.addEventListener('click', loadSample);
  el.emptySample.addEventListener('click', loadSample);
  el.regen.addEventListener('click', () => {
    if (S.busy) return;
    el.form.scrollIntoView({ block: 'start', behavior: 'smooth' });
    if (S.file) el.submit.focus();
  });

  el.printFixTool?.addEventListener('click', () => { startPrintFix(); });
  $$('[data-post-tool].is-soon').forEach((btn) => {
    btn.addEventListener('click', () => toast('このツールは準備中です'));
  });

  /* ── boot ── */
  el.toneSeg.querySelectorAll('button').forEach((b, i) => {
    Object.assign(b.style, {
      width: '20px', height: '20px', padding: '0', minHeight: '20px',
      borderRadius: '50%', background: b.dataset.tone,
      border: '1px solid rgba(16,22,36,.18)',
      boxShadow: i === 0 ? '0 0 0 2px var(--color-surface),0 0 0 3.5px var(--color-primary)' : 'none'
    });
    b.addEventListener('click', () => {
      el.toneSeg.querySelectorAll('button').forEach((x) => { x.style.boxShadow = 'none'; });
      b.style.boxShadow = '0 0 0 2px var(--color-surface),0 0 0 3.5px var(--color-primary)';
    });
  });

  el.download.setAttribute('aria-disabled', 'true');
  el.download.classList.add('is-disabled');
  el.download.removeAttribute('href');
  setMode('print');
  lockUI(false);
  lockViewer(false);
  updateCount();
  syncPostTools();
})();
