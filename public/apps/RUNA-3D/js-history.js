/* RUNA-3D — サーバー保存の生成履歴（GET /api/runa-3d/jobs） */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const el = {
    list: $('#railList'),
    search: $('#railSearch'),
    filters: $('#railFilters'),
    filterDrop: $('#railFilterDrop'),
    filterTrigger: $('#railFilterTrigger'),
    filterMenu: $('#railFilterMenu'),
    filterLabel: $('#railFilterLabel'),
    count: $('#railCount'),
    cntAll: $('#cntAll'),
  };
  if (!el.list) return;

  const MODE_TAG = { print: 'プリント', lowpoly: 'ローポリ', ugc: 'UGC' };
  /** サーバー未保存の「新しい生成」用プレースホルダ ID */
  const DRAFT_JOB_ID = '__draft_new__';
  const FILTER_LABEL = {
    all: 'すべて',
    print: 'プリント',
    lowpoly: 'ローポリ',
    ugc: 'UGC',
    fail: '失敗',
  };

  let jobs = [];
  let filter = 'all';
  let query = '';
  let activeId = null;
  let draftActive = false;
  let pollTimer = null;
  let ctxJobId = null;
  const titleRetry = new Set();
  const FALLBACK_TITLE_RE = /^生成モデル \d{1,2}\/\d{1,2}$/;

  const ctxMenu = document.createElement('div');
  ctxMenu.className = 'rail-ctx';
  ctxMenu.hidden = true;
  ctxMenu.setAttribute('role', 'menu');
  document.body.appendChild(ctxMenu);

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function clockTime(ts) {
    const d = new Date(ts * 1000);
    return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function groupLabel(ts) {
    const d = new Date(ts * 1000);
    const now = new Date();
    const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startDay = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const diff = (startToday - startDay) / 86400000;
    if (diff === 0) return '今日';
    if (diff === 1) return '昨日';
    return `${d.getMonth() + 1}月${d.getDate()}日`;
  }

  function jobById(id) {
    return jobs.find((j) => j.jobId === id) || null;
  }

  function matchesFilter(job) {
    if (filter === 'all') return true;
    if (filter === 'fail') return job.status === 'failed';
    if (job.status === 'failed') return false;
    return job.mode === filter;
  }

  function matchesQuery(job) {
    if (!query) return true;
    const hay = `${job.title || ''} ${job.jobId} ${MODE_TAG[job.mode] || ''}`.toLowerCase();
    return hay.includes(query.toLowerCase());
  }

  function stateDot(job) {
    if (job.status === 'running') return '<i class="st run" aria-hidden="true"></i>';
    if (job.status === 'failed') return '<i class="st warn" aria-hidden="true"></i>';
    return '<i class="st" aria-hidden="true"></i>';
  }

  function titleOf(job) {
    if (job.title?.trim()) return job.title.trim();
    if (job.status === 'running') return '生成中…';
    if (job.status === 'failed') return '生成失敗';
    return 'タイトル生成中…';
  }

  function thumbHtml(job) {
    const url = job.thumbnailUrl;
    if (url) {
      return `<span class="hthumb"><img src="${escapeAttr(url)}" alt="" loading="lazy" decoding="async"></span>`;
    }
    const tag = (MODE_TAG[job.mode] || '3D').slice(0, 3);
    return `<span class="hthumb">${escapeHtml(tag)}</span>`;
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeAttr(s) {
    return escapeHtml(s).replace(/'/g, '&#39;');
  }

  function draftItemHtml() {
    const on = activeId === DRAFT_JOB_ID ? ' on' : '';
    return `<button type="button" class="hitem hitem-draft${on}" role="listitem" data-job-id="${DRAFT_JOB_ID}" ${
      on ? 'aria-current="true"' : ''
    }>
      <span class="hthumb hthumb-draft" aria-hidden="true">＋</span>
      <span class="h-body"><span class="h-name">新しいモデル</span>
      <span class="h-meta"><span>画像と設定を選んで生成</span></span></span>
      <span class="h-state"><span class="h-draft-tag">下書き</span></span>
    </button>`;
  }

  function itemHtml(job) {
    const on = job.jobId === activeId ? ' on' : '';
    const pin = job.pinnedAt ? '<span class="h-pin" title="固定済み" aria-hidden="true">★</span>' : '';
    const meta = job.status === 'running'
      ? `<span>${job.progress || 0}%</span>`
      : `<span>${escapeHtml(MODE_TAG[job.mode] || job.mode || '')}</span>`;
    return `<button type="button" class="hitem${on}" role="listitem" data-job-id="${escapeAttr(job.jobId)}">
      ${thumbHtml(job)}
      <span class="h-body"><span class="h-name">${pin}${escapeHtml(titleOf(job))}</span>
      <span class="h-meta">${meta}</span></span>
      <span class="h-state">${stateDot(job)}<span class="h-time">${clockTime(job.createdAt)}</span></span>
    </button>`;
  }

  function renderGroup(label, items) {
    if (!items.length) return '';
    let html = `<div class="hgroup"><div class="hgroup-h"><span>${escapeHtml(label)}</span><span>${items.length}件</span></div>`;
    for (const job of items) html += itemHtml(job);
    html += '</div>';
    return html;
  }

  function syncFilterUi() {
    const label = FILTER_LABEL[filter] || FILTER_LABEL.all;
    if (el.filterLabel) el.filterLabel.textContent = label;
    $$('[data-filter]', el.filterMenu || el.filters).forEach((opt) => {
      const key = opt.getAttribute('data-filter') || 'all';
      const on = key === filter;
      opt.classList.toggle('on', on);
      opt.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  function closeFilterMenu() {
    if (!el.filterMenu || !el.filterTrigger) return;
    el.filterMenu.hidden = true;
    el.filterDrop?.classList.remove('open');
    el.filterTrigger.setAttribute('aria-expanded', 'false');
  }

  function openFilterMenu() {
    if (!el.filterMenu || !el.filterTrigger) return;
    el.filterMenu.hidden = false;
    el.filterDrop?.classList.add('open');
    el.filterTrigger.setAttribute('aria-expanded', 'true');
  }

  function setFilter(next) {
    filter = next && Object.hasOwn(FILTER_LABEL, next) ? next : 'all';
    syncFilterUi();
    render();
  }

  function render() {
    const visible = jobs.filter((j) => matchesFilter(j) && matchesQuery(j));

    el.count.textContent = String(jobs.filter((j) => j.status === 'succeeded').length);
    if (el.cntAll) el.cntAll.textContent = String(jobs.length);
    syncFilterUi();

    const parts = [];
    if (draftActive) {
      parts.push(
        `<div class="hgroup hgroup-draft"><div class="hgroup-h"><span>いま</span></div>${draftItemHtml()}</div>`
      );
    }

    if (!visible.length && !draftActive) {
      el.list.innerHTML =
        '<div class="rail-empty"><b>表示できる履歴がありません</b>生成するとアカウントに保存され、ここに表示されます。</div>';
      return;
    }

    const pinned = visible.filter((j) => j.pinnedAt);
    const rest = visible.filter((j) => !j.pinnedAt);

    const groups = new Map();
    for (const job of rest) {
      const key = groupLabel(job.createdAt);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(job);
    }

    parts.push(renderGroup('固定', pinned));
    for (const [label, items] of groups) {
      parts.push(renderGroup(label, items));
    }
    el.list.innerHTML = parts.filter(Boolean).join('');
  }

  function isFallbackTitle(title) {
    const t = (title || '').trim();
    return t && FALLBACK_TITLE_RE.test(t);
  }

  function needsTitleWork(job) {
    if (job.status === 'running') return true;
    if (job.status !== 'succeeded') return false;
    return !job.title?.trim() || isFallbackTitle(job.title);
  }

  async function retryFallbackTitle(job) {
    if (!job?.jobId || titleRetry.has(job.jobId)) return;
    if (!needsTitleWork(job) || job.status !== 'succeeded') return;
    if (!isFallbackTitle(job.title) && job.title?.trim()) return;
    titleRetry.add(job.jobId);
    try {
      await fetch(`/api/runa-3d/jobs/${encodeURIComponent(job.jobId)}/generate-title`, {
        method: 'POST',
        credentials: 'include',
        headers: { Accept: 'application/json' },
      });
    } catch {
      titleRetry.delete(job.jobId);
    }
  }

  function schedulePoll() {
    clearTimeout(pollTimer);
    const pending = jobs.some((j) => needsTitleWork(j));
    if (pending) pollTimer = setTimeout(() => void refresh(), 2800);
  }

  async function refresh() {
    try {
      const res = await fetch('/api/runa-3d/jobs?limit=36', {
        credentials: 'include',
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) return;
      const data = await res.json();
      jobs = Array.isArray(data.jobs) ? data.jobs : [];
      for (const job of jobs) void retryFallbackTitle(job);
      render();
      schedulePoll();
    } catch {
      /* ignore */
    }
  }

  function beginDraft() {
    draftActive = true;
    activeId = DRAFT_JOB_ID;
    render();
  }

  function clearDraft() {
    draftActive = false;
    if (activeId === DRAFT_JOB_ID) activeId = null;
    render();
  }

  function setActive(jobId) {
    if (jobId === DRAFT_JOB_ID) {
      beginDraft();
      return;
    }
    if (jobId) {
      draftActive = false;
      activeId = jobId;
    } else if (!draftActive) {
      activeId = null;
    }
    render();
  }

  async function patchJob(jobId, body) {
    const res = await fetch(`/api/runa-3d/jobs/${encodeURIComponent(jobId)}`, {
      method: 'PATCH',
      credentials: 'include',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = res.headers.get('content-type')?.includes('json') ? await res.json() : {};
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    return data;
  }

  async function deleteJob(jobId) {
    const res = await fetch(`/api/runa-3d/jobs/${encodeURIComponent(jobId)}`, {
      method: 'DELETE',
      credentials: 'include',
      headers: { Accept: 'application/json' },
    });
    const data = res.headers.get('content-type')?.includes('json') ? await res.json() : {};
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    return data;
  }

  function hideContextMenu() {
    ctxMenu.hidden = true;
    ctxJobId = null;
  }

  function showContextMenu(jobId, x, y) {
    const job = jobById(jobId);
    if (!job) return;
    ctxJobId = jobId;
    const pinned = Boolean(job.pinnedAt);
    ctxMenu.innerHTML = `
      <button type="button" role="menuitem" data-act="rename">名前を変更…</button>
      <button type="button" role="menuitem" data-act="pin">${pinned ? '固定を解除' : 'お気に入りに固定'}</button>
      <button type="button" role="menuitem" data-act="delete" class="danger">削除…</button>`;
    ctxMenu.hidden = false;
    const rect = { w: 200, h: 120 };
    const left = Math.min(x, window.innerWidth - rect.w - 8);
    const top = Math.min(y, window.innerHeight - rect.h - 8);
    ctxMenu.style.left = `${Math.max(8, left)}px`;
    ctxMenu.style.top = `${Math.max(8, top)}px`;
  }

  async function handleRename(jobId) {
    const job = jobById(jobId);
    if (!job) return;
    const next = window.prompt('履歴の名前', titleOf(job));
    if (next === null) return;
    const title = next.trim();
    if (!title) return;
    try {
      await patchJob(jobId, { title });
      await refresh();
    } catch (err) {
      window.alert(err instanceof Error ? err.message : '名前の変更に失敗しました');
    }
  }

  async function handlePin(jobId) {
    const job = jobById(jobId);
    if (!job) return;
    try {
      await patchJob(jobId, { pinned: !job.pinnedAt });
      await refresh();
    } catch (err) {
      window.alert(err instanceof Error ? err.message : '固定の更新に失敗しました');
    }
  }

  async function handleDelete(jobId) {
    const job = jobById(jobId);
    if (!job) return;
    const label = titleOf(job);
    if (!window.confirm(`「${label}」を履歴から削除しますか？\n（元に戻せません）`)) return;
    try {
      await deleteJob(jobId);
      if (activeId === jobId) {
        document.dispatchEvent(new CustomEvent('runa3d:job-deleted', { detail: { jobId } }));
        setActive(null);
      }
      await refresh();
    } catch (err) {
      window.alert(err instanceof Error ? err.message : '削除に失敗しました');
    }
  }

  ctxMenu.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-act]');
    if (!btn || !ctxJobId) return;
    const act = btn.getAttribute('data-act');
    const id = ctxJobId;
    hideContextMenu();
    if (act === 'rename') void handleRename(id);
    else if (act === 'pin') void handlePin(id);
    else if (act === 'delete') void handleDelete(id);
  });

  document.addEventListener('click', (e) => {
    hideContextMenu();
    if (el.filterDrop && !el.filterDrop.contains(e.target)) closeFilterMenu();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hideContextMenu();
      closeFilterMenu();
    }
  });
  window.addEventListener('scroll', () => hideContextMenu(), true);

  el.list.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-job-id]');
    if (!btn) return;
    const jobId = btn.getAttribute('data-job-id');
    if (!jobId) return;
    if (jobId === DRAFT_JOB_ID) {
      setActive(DRAFT_JOB_ID);
      document.dispatchEvent(new CustomEvent('runa3d:new-generation'));
      return;
    }
    setActive(jobId);
    document.dispatchEvent(new CustomEvent('runa3d:open-job', { detail: { jobId } }));
  });

  el.list.addEventListener('contextmenu', (e) => {
    const btn = e.target.closest('[data-job-id]');
    if (!btn) return;
    e.preventDefault();
    const jobId = btn.getAttribute('data-job-id');
    if (!jobId || jobId === DRAFT_JOB_ID) return;
    showContextMenu(jobId, e.clientX, e.clientY);
  });

  el.search?.addEventListener('input', () => {
    query = el.search.value.trim();
    render();
  });

  el.filterTrigger?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (el.filterMenu?.hidden) openFilterMenu();
    else closeFilterMenu();
  });

  el.filterMenu?.addEventListener('click', (e) => {
    const opt = e.target.closest('[data-filter]');
    if (!opt || opt.disabled) return;
    e.stopPropagation();
    setFilter(opt.getAttribute('data-filter') || 'all');
    closeFilterMenu();
  });

  window.Runa3dHistory = { refresh, setActive, beginDraft, clearDraft };

  void refresh();
})();