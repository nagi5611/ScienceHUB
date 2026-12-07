/* RUNA-3D — 履歴レールのレイアウト用（折りたたみ・ドロワーのみ。履歴データは別モジュール） */
(() => {
  'use strict';

  const KEY_COLLAPSED = 'runa3d.rail.collapsed';
  const $ = (s, r = document) => r.querySelector(s);

  const el = {
    shell: $('#appShell'),
    rail: $('#rail'),
    collapse: $('#railCollapse'),
    toggle: $('#railToggle'),
    backdrop: $('#railBackdrop'),
    newBtn: $('#railNew'),
  };
  if (!el.rail || !el.collapse) return;

  function setCollapsed(on) {
    el.rail.classList.toggle('collapsed', on);
    el.shell?.classList.toggle('is-rail-collapsed', on);
    el.collapse.setAttribute('aria-expanded', String(!on));
    el.collapse.setAttribute(
      'aria-label',
      on ? 'サイドメニューをひらく' : 'サイドメニューをたたむ'
    );
    try {
      localStorage.setItem(KEY_COLLAPSED, on ? '1' : '0');
    } catch (_) {
      /* ignore */
    }
  }

  function openDrawer() {
    el.rail.classList.add('open');
    if (el.backdrop) {
      el.backdrop.hidden = false;
      requestAnimationFrame(() => el.backdrop.classList.add('show'));
    }
    el.toggle?.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    el.rail.classList.remove('open');
    if (el.backdrop) {
      el.backdrop.classList.remove('show');
      setTimeout(() => {
        if (!el.rail.classList.contains('open')) el.backdrop.hidden = true;
      }, 220);
    }
    el.toggle?.setAttribute('aria-expanded', 'false');
  }

  try {
    if (localStorage.getItem(KEY_COLLAPSED) === '1' && window.innerWidth > 1180) {
      setCollapsed(true);
    }
  } catch (_) {
    /* ignore */
  }

  el.collapse.addEventListener('click', () => {
    if (window.innerWidth <= 1180) return closeDrawer();
    setCollapsed(!el.rail.classList.contains('collapsed'));
  });

  el.toggle?.addEventListener('click', () => {
    el.rail.classList.contains('open') ? closeDrawer() : openDrawer();
  });
  el.backdrop?.addEventListener('click', closeDrawer);

  el.newBtn?.addEventListener('click', () => {
    document.dispatchEvent(new CustomEvent('runa3d:new-generation'));
    document.getElementById('setupForm')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    if (window.innerWidth <= 1180) closeDrawer();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && el.rail.classList.contains('open')) closeDrawer();
  });
})();