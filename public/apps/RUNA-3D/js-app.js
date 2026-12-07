/* ScienceHUB 3Dスタジオ — UI（生成は /api/runa-3d 経由、モデル・サムネは同一オリジン配信）
   POST /api/runa-3d/generate -> { jobId }
   GET  /api/runa-3d/jobs/:jobId */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const DEMO_GLB = 'assets/demo-model.glb';
  const JOB_STORAGE_KEY = 'runa3d_active_job';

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
    topoSeg: $('#topoSeg'), texturePromptBlock: $('#texturePromptBlock'),
    submit: $('#submitBtn'), submitLabel: $('#submitLabel'),
    empty: $('#emptyState'),
    genLayer: $('#genLayer'), loaderHost: $('#loaderHost'),
    srcThumb: $('#srcThumb'), srcThumbImg: $('#srcThumbImg'),
    resetView: $('#resetView'), download: $('#downloadBtn'),
    shadeSeg: $('#shadeSeg'),
    stats: $('#stats'), regen: $('#regenBtn'), toast: $('#toast'),
    postToolsPanel: $('#postToolsPanel'),
    printFixTool: $('[data-post-tool="print-fix"]'),
    uvUnwrapTool: $('[data-post-tool="uv-unwrap"]'),
    retextureTool: $('[data-post-tool="retexture"]'),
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

  /** クリップボード貼り付け（Ctrl+V）で画像を受け付ける */
  function handleImagePaste(e) {
    if (S.busy) return;
    const cd = e.clipboardData;
    if (!cd) return;
    const items = cd.items ? [...cd.items] : [];
    for (const item of items) {
      if (!item.type.startsWith('image/')) continue;
      const blob = item.getAsFile();
      if (!blob) continue;
      e.preventDefault();
      const ext = blob.type === 'image/jpeg' ? 'jpg' : blob.type === 'image/webp' ? 'webp' : 'png';
      const name = blob.name && blob.name !== 'image.png' ? blob.name : `pasted-${Date.now()}.${ext}`;
      setFile(new File([blob], name, { type: blob.type }));
      return;
    }
    const file = cd.files?.[0];
    if (file && ALLOWED.includes(file.type)) {
      e.preventDefault();
      setFile(file);
    }
  }

  document.addEventListener('paste', (e) => {
    if (S.busy) return;
    const ae = document.activeElement;
    if (ae === el.tp) return;
    handleImagePaste(e);
  });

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

  function syncTexturePromptVisibility() {
    const show = S.mode === 'print' && el.colorChk.checked;
    if (el.texturePromptBlock) el.texturePromptBlock.hidden = !show;
    el.tp.disabled = !show || S.busy;
    if (!show) el.tp.value = '';
    updateCount();
  }

  el.colorChk.addEventListener('change', () => {
    syncTexturePromptVisibility();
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
    const m = S.mode;
    const color = el.colorChk.checked;
    syncTexturePromptVisibility();
    el.noOpt.classList.toggle('done', m !== 'print' || color || el.pipelineChk.checked);
    el.submit.disabled = S.busy || !S.file;
    el.submitLabel.textContent = S.busy ? '生成しています…' : '3Dモデルを生成';
  }

  function setStatus() { /* プレビュー横のステータス表示は非表示 */ }

  function canRunPrintFix() {
    return Boolean(S.jobId) && Boolean(S.result) && !S.result.demo && !S.simulate;
  }

  function canRunPostTool() {
    return canRunPrintFix();
  }

  function syncPostTools() {
    const show = Boolean(S.result);
    if (el.postToolsPanel) el.postToolsPanel.hidden = !show;
    const ok = canRunPostTool() && !S.busy;
    [el.printFixTool, el.uvUnwrapTool, el.retextureTool].forEach((btn) => {
      if (!btn) return;
      btn.disabled = !ok;
      btn.setAttribute('aria-disabled', ok ? 'false' : 'true');
    });
  }

  function lockUI(busy) {
    S.busy = busy;
    [el.colorChk, el.pipelineChk, el.polyLow, el.polyUgc].forEach((c) => { c.disabled = busy; });
    el.tp.disabled = busy || !el.colorChk.checked;
    $$('.mode input').forEach((i) => { i.disabled = busy; });
    $$('#topoSeg button').forEach((b) => { b.disabled = busy; });
    el.regen.disabled = busy || !S.result;
    el.fileClear.disabled = busy;
    el.submit.dataset.loading = busy ? 'true' : 'false';
    syncPostTools();
    sync();
  }

  function lockViewer(on) {
    [el.resetView, ...$$('#shadeSeg button')].forEach((b) => { b.disabled = !on; });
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

  /** 画面上の生成追従だけやめる（サーバー上のジョブは継続） */
  function detachGenerationUi() {
    stopPolling();
    stopTimer();
    S.busy = false;
    S.simulate = false;
    lockUI(false);
    hideLoader(true);
    S.loader?.reset();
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

  /** 新しい生成へ移るときプレビュー上のモデルを消す */
  function clearPreviewWorkspace() {
    if (S.busy) return;
    window.ModelViewer?.clear();
    S.result = null;
    S.jobId = null;
    rememberJobId(null);
    window.Runa3dHistory?.setActive?.(null);
    el.empty.hidden = false;
    el.srcThumb.hidden = true;
    el.regen.disabled = true;
    lockViewer(false);
    renderStats(null, null);
    el.download.setAttribute('aria-disabled', 'true');
    el.download.classList.add('is-disabled');
    el.download.removeAttribute('href');
    if (!el.genLayer.hidden && !S.busy) hideLoader(true);
    syncPostTools();
  }

  el.shadeSeg.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-shade]');
    if (!b || b.disabled) return;
    $$('#shadeSeg button').forEach((x) => x.classList.toggle('on', x === b));
    window.ModelViewer?.setShade(b.dataset.shade);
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

  /** 履歴から完了モデルを表示（生成ローダーは出さない） */
  async function presentHistoryResult(result) {
    const viewUrl = previewGlbUrl(result);
    if (!viewUrl) {
      toast('プレビュー用のモデル URL がありません');
      return;
    }
    S.result = result;
    setDownload(result.glbUrl, (S.file?.name || 'model').replace(/\.[^.]+$/, '') + '.glb');
    el.srcThumb.hidden = !S.file;
    el.empty.hidden = true;
    renderStats(null, null);

    const ok = await waitForViewer();
    if (!ok) {
      toast('3Dプレビューを初期化できませんでした。GLBをダウンロードして確認してください。');
      return;
    }
    try {
      const info = await window.ModelViewer.load(viewUrl);
      lockViewer(true);
      el.regen.disabled = false;
      renderStats(info, null);
      syncPostTools();
      window.Runa3dHistory?.setActive?.(S.jobId);
      window.Runa3dHistory?.refresh?.();
      void nudgeTitleGeneration(S.jobId);
    } catch {
      toast('モデルの読み込みに失敗しました。GLBを保存して確認してください。');
      syncPostTools();
    }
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
      window.Runa3dHistory?.setActive?.(S.jobId);
      window.Runa3dHistory?.refresh?.();
      void nudgeTitleGeneration(S.jobId);
    } catch (err) {
      toast('モデルの読み込みに失敗しました。GLBを保存して確認してください。');
      setTimeout(() => hideLoader(), 1500);
      syncPostTools();
    }
  }

  function rememberJobId(id) {
    if (id) sessionStorage.setItem(JOB_STORAGE_KEY, id);
    else sessionStorage.removeItem(JOB_STORAGE_KEY);
    if (id) window.Runa3dHistory?.setActive?.(id);
  }

  const FALLBACK_TITLE_RE = /^生成モデル \d{1,2}\/\d{1,2}$/;

  function isFallbackMeshyTitle(title) {
    const t = (title || '').trim();
    return t && FALLBACK_TITLE_RE.test(t);
  }

  /** バックグラウンドの Luna タイトル生成のフォールバック */
  async function nudgeTitleGeneration(jobId) {
    if (!jobId) return;
    await new Promise((r) => setTimeout(r, 1500));
    try {
      const res = await fetch(`/api/runa-3d/jobs/${encodeURIComponent(jobId)}`, {
        credentials: 'include',
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) return;
      const job = await res.json();
      if (job.title?.trim() && !isFallbackMeshyTitle(job.title)) {
        window.Runa3dHistory?.refresh?.();
        return;
      }
      await fetch(`/api/runa-3d/jobs/${encodeURIComponent(jobId)}/generate-title`, {
        method: 'POST',
        credentials: 'include',
        headers: { Accept: 'application/json' },
      });
      window.Runa3dHistory?.refresh?.();
    } catch {
      /* ignore */
    }
  }

  /** 履歴から過去ジョブを開く（生成中でも UI を切り替え） */
  async function openJobFromHistory(jobId) {
    if (!jobId) return;
    const openingId = jobId;
    detachGenerationUi();
    S.jobId = jobId;
    rememberJobId(jobId);
    try {
      const res = await fetch(`/api/runa-3d/jobs/${encodeURIComponent(jobId)}`, {
        credentials: 'include',
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) {
        toast('履歴を開けませんでした');
        return;
      }
      const job = await res.json();
      if (S.jobId !== openingId) return;

      if (job.status === 'running') {
        S.busy = true;
        S.startedAt = Date.now();
        lockUI(true);
        showLoader();
        loader().reset();
        setStatus('running', '生成中');
        loader().setMessage(job.message || 'サーバーで処理を続けています…');
        loader().setStage(stageOf(job), Number(job.progress) || 2);
        S.pollTimer = setTimeout(poll, 800);
        window.Runa3dHistory?.refresh?.();
        return;
      }
      if (job.status === 'succeeded' && job.glbUrl) {
        await presentHistoryResult({
          glbUrl: job.glbUrl,
          previewGlbUrl: job.previewGlbUrl,
          thumbnailUrl: job.thumbnailUrl,
        });
        return;
      }
      if (job.status === 'failed') {
        toast(job.error || 'この生成は失敗しています', '失敗');
      }
    } catch {
      toast('履歴の読み込みに失敗しました');
    }
  }

  /** タブ再開時に進行中／完了ジョブを復帰する */
  async function resumeActiveJob() {
    const id = sessionStorage.getItem(JOB_STORAGE_KEY);
    if (!id || S.busy) return;
    S.jobId = id;
    try {
      const res = await fetch(`/api/runa-3d/jobs/${encodeURIComponent(id)}`, {
        credentials: 'include',
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) {
        rememberJobId(null);
        return;
      }
      const job = await res.json();
      if (job.status === 'running') {
        S.busy = true;
        S.startedAt = Date.now();
        lockUI(true);
        showLoader();
        setStatus('running', '生成中');
        loader().setMessage(job.message || 'サーバーで処理を続けています…');
        const stage = stageOf(job);
        loader().setStage(stage, Number(job.progress) || 2);
        S.pollTimer = setTimeout(poll, 800);
        toast('進行中の生成を再開しました');
      } else if (job.status === 'succeeded' && job.glbUrl) {
        await present({
          glbUrl: job.glbUrl,
          previewGlbUrl: job.previewGlbUrl,
          thumbnailUrl: job.thumbnailUrl,
        });
        toast('完了したモデルを表示しました');
      } else if (job.status === 'failed') {
        rememberJobId(null);
      }
    } catch {
      /* 無視 */
    }
  }

  /* ── polling ── */
  function stopPolling() { clearTimeout(S.pollTimer); S.pollTimer = null; }

  function stageOf(job) {
    if (job.phase === 'uv_unwrap') return 'uv-unwrap';
    if (job.phase === 'retexture') return 'retexture';
    const msg = (job.message || '').toLowerCase();
    if (/repair|修復/.test(msg)) return 'print-repair';
    if (/analy/.test(msg) || job.analyze) return 'print-analyze';
    if (/uv/.test(msg)) return 'uv-unwrap';
    if (/texture|テクスチャ|質感/.test(msg)) return 'retexture';
    return S.mode === 'print' && el.pipelineChk.checked ? 'image-to-3d' : 'single';
  }

  async function poll() {
    if (S.simulate) return simulateTick();
    const pollJobId = S.jobId;
    if (!pollJobId) return;
    try {
      const res = await fetch(`/api/runa-3d/jobs/${encodeURIComponent(pollJobId)}`, {
        credentials: 'include',
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(`status ${res.status}`);
      const job = await res.json();

      if (S.jobId !== pollJobId) return;
      if (job.jobId && job.jobId !== S.jobId) return;

      if (job.status === 'succeeded') {
        stopPolling();
        rememberJobId(S.jobId);
        if (!job.glbUrl) throw new Error('glbUrl がレスポンスに含まれていません');
        return present({
          glbUrl: job.glbUrl,
          previewGlbUrl: job.previewGlbUrl,
          thumbnailUrl: job.thumbnailUrl,
        });
      }
      if (job.status === 'failed') {
        rememberJobId(null);
        return fail(job.error);
      }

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
    rememberJobId(null);
    stopPolling();
    stopTimer();
    S.busy = false;
    lockUI(false);
    setStatus('err', '失敗');
    showLoader();
    loader().fail(msg);
    syncPostTools();
  }

  async function startJobPostProcess(endpoint, { loaderStage, startMessage, failLabel, jsonBody }) {
    if (!canRunPostTool() || S.busy) return;

    S.busy = true;
    S.startedAt = Date.now();
    S.lastPct = loaderStage === 'print-analyze' ? 80 : 15;
    S.stage = loaderStage;
    lockUI(true);
    lockViewer(false);
    showLoader();
    setStatus('running', '処理中');
    loader().reset();
    loader().setStage(loaderStage, 2);
    loader().setMessage(startMessage);
    startTimer();

    try {
      const headers = { Accept: 'application/json' };
      const fetchInit = { method: 'POST', credentials: 'include', headers };
      if (jsonBody) {
        headers['Content-Type'] = 'application/json';
        fetchInit.body = JSON.stringify(jsonBody);
      }
      const res = await fetch(
        `/api/runa-3d/jobs/${encodeURIComponent(S.jobId)}/${endpoint}`,
        fetchInit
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
        return fail(data.error || `${failLabel}に失敗しました`);
      }
      const stage = stageOf(data);
      let pct = Number(data.progress) || 3;
      if (!['image-to-3d', 'single', 'uv-unwrap', 'retexture'].includes(stage)) {
        pct = Math.max(80, S.lastPct);
      }
      S.lastPct = pct;
      loader().setStage(stage, pct);
      if (data.message) loader().setMessage(data.message);
      S.pollTimer = setTimeout(poll, 1200);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      fail(`${failLabel}を開始できませんでした（${msg}）`);
    }
  }

  function startPrintFix() {
    return startJobPostProcess('print-fix', {
      loaderStage: 'print-analyze',
      startMessage: '印刷修正を開始しています…',
      failLabel: '印刷修正',
    });
  }

  function startUvUnwrap() {
    return startJobPostProcess('uv-unwrap', {
      loaderStage: 'uv-unwrap',
      startMessage: 'UV アンラップを開始しています…',
      failLabel: 'UV アンラップ',
    });
  }

  async function startRetexture() {
    if (!canRunPostTool() || S.busy) return;
    const texturePrompt = window.prompt(
      'テクスチャの指示を入力してください（例：つや消しの白、青い金属、木目）',
      ''
    );
    const trimmed = (texturePrompt || '').trim();
    let useSourceImage = false;
    if (!trimmed) {
      if (!S.file) {
        toast('指示文を入力するか、画像付きで生成したモデルで試してください');
        return;
      }
      if (!window.confirm('指示文なしで、生成時の入力画像を参照してテクスチャを作りますか？')) {
        return;
      }
      useSourceImage = true;
    } else if (S.file && window.confirm('生成時の入力画像もスタイル参照に使いますか？')) {
      useSourceImage = true;
    }
    return startJobPostProcess('retexture', {
      loaderStage: 'retexture',
      startMessage: 'AI テクスチャを開始しています…',
      failLabel: 'AIテクスチャ',
      jsonBody: { texturePrompt: trimmed, useSourceImage },
    });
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

    clearPreviewWorkspace();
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
        S.topoChip === 'precise' ? 't2' : 't2.5'
      );
      if (el.polyLow.value) fd.append('targetPolycount', el.polyLow.value);
    }
    if (S.mode === 'ugc' && el.polyUgc.value) fd.append('targetPolycount', el.polyUgc.value);

    try {
      const res = await fetch('/api/runa-3d/generate', {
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
      rememberJobId(S.jobId);
      window.Runa3dHistory?.refresh?.();
      loader().setMessage('サーバーで生成を開始しました…');
      S.pollTimer = setTimeout(poll, 1200);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      fail(`生成を開始できませんでした（${msg}）。ログイン状態を確認してやり直してください。`);
    }
  });

  el.regen.addEventListener('click', () => {
    if (S.busy) return;
    el.form.scrollIntoView({ block: 'start', behavior: 'smooth' });
    if (S.file) el.submit.focus();
  });

  el.printFixTool?.addEventListener('click', () => { void startPrintFix(); });
  el.uvUnwrapTool?.addEventListener('click', () => { void startUvUnwrap(); });
  el.retextureTool?.addEventListener('click', () => { void startRetexture(); });
  $$('[data-post-tool].is-soon').forEach((btn) => {
    btn.addEventListener('click', () => toast('このツールは準備中です'));
  });

  /* ── boot ── */
  el.download.setAttribute('aria-disabled', 'true');
  el.download.classList.add('is-disabled');
  el.download.removeAttribute('href');
  setMode('print');
  lockUI(false);
  lockViewer(false);
  updateCount();
  syncPostTools();
  document.addEventListener('runa3d:open-job', (e) => {
    void openJobFromHistory(e.detail?.jobId);
  });
  document.addEventListener('runa3d:new-generation', () => {
    clearPreviewWorkspace();
  });
  document.addEventListener('runa3d:job-deleted', (e) => {
    const id = e.detail?.jobId;
    if (id && S.jobId === id) clearPreviewWorkspace();
  });

  resumeActiveJob();
})();
