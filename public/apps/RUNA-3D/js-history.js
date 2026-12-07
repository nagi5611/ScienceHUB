/* RUNA-3D — サーバー保存の生成履歴（GET /api/meshy/jobs） */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const el = {
    list: $('#railList'),
    search: $('#railSearch'),
    filters: $('#railFilters'),
    count: $('#railCount'),
    cntAll: $('#cntAll'),
  };
  if (!el.list) return;

  const MODE_TAG = { print: 'プリント', lowpoly: 'ローポリ', ugc: 'UGC' };

  let jobs = [];
  let filter = 'all';
  let query = '';
  let activeId = null;
  let pollTimer = null;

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

  function render() {
    const visible = jobs.filter((j) => matchesFilter(j) && matchesQuery(j));

    el.count.textContent = String(jobs.filter((j) => j.status === 'succeeded').length);
    if (el.cntAll) el.cntAll.textContent = String(jobs.length);

    if (!visible.length) {
      el.list.innerHTML =
        '<div class="rail-empty"><b>表示できる履歴がありません</b>生成するとアカウントに保存され、ここに表示されます。</div>';
      return;
    }

    const groups = new Map();
    for (const job of visible) {
      const key = groupLabel(job.createdAt);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(job);
    }

    const parts = [];
    for (const [label, items] of groups) {
      parts.push(`<div class="hgroup"><div class="hgroup-h"><span>${escapeHtml(label)}</span><span>${items.length}件</span></div>`);
      for (const job of items) {
        const on = job.jobId === activeId ? ' on' : '';
        const meta = job.status === 'running'
          ? `<span>${job.progress || 0}%</span>`
          : `<span>${escapeHtml(MODE_TAG[job.mode] || job.mode || '')}</span>`;
        parts.push(`<button type="button" class="hitem${on}" role="listitem" data-job-id="${escapeAttr(job.jobId)}">
          ${thumbHtml(job)}
          <span class="h-body"><span class="h-name">${escapeHtml(titleOf(job))}</span>
          <span class="h-meta">${meta}</span></span>
          <span class="h-state">${stateDot(job)}<span class="h-time">${clockTime(job.createdAt)}</span></span>
        </button>`);
      }
      parts.push('</div>');
    }
    el.list.innerHTML = parts.join('');
  }

  function schedulePoll() {
    clearTimeout(pollTimer);
    const pending = jobs.some(
      (j) => j.status === 'running' || (j.status === 'succeeded' && !j.title?.trim())
    );
    if (pending) pollTimer = setTimeout(() => void refresh(), 2800);
  }

  async function refresh() {
    try {
      const res = await fetch('/api/meshy/jobs?limit=36', {
        credentials: 'include',
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) return;
      const data = await res.json();
      jobs = Array.isArray(data.jobs) ? data.jobs : [];
      render();
      schedulePoll();
    } catch {
      /* ignore */
    }
  }

  function setActive(jobId) {
    activeId = jobId || null;
    render();
  }

  el.list.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-job-id]');
    if (!btn) return;
    const jobId = btn.getAttribute('data-job-id');
    if (!jobId) return;
    setActive(jobId);
    document.dispatchEvent(new CustomEvent('runa3d:open-job', { detail: { jobId } }));
  });

  el.search?.addEventListener('input', () => {
    query = el.search.value.trim();
    render();
  });

  el.filters?.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-filter]');
    if (!chip || chip.disabled) return;
    filter = chip.getAttribute('data-filter') || 'all';
    $$('.fchip', el.filters).forEach((c) => {
      const on = c === chip;
      c.classList.toggle('on', on);
      c.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    render();
  });

  window.Runa3dHistory = { refresh, setActive };

  void refresh();
})();