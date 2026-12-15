/* Theme runs before paint; control binds after parsing. */
(() => {
  'use strict';
  const key = 'luluben-v2-theme';
  const root = document.documentElement;
  const preference = window.matchMedia('(prefers-color-scheme: dark)');
  let manual = false;
  try {
    const saved = localStorage.getItem(key);
    if (saved === 'light' || saved === 'dark') { root.dataset.theme = saved; manual = true; }
  } catch { /* Storage unavailable. */ }
  if (!manual) root.dataset.theme = preference.matches ? 'dark' : 'light';
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme-toggle');
    if (!button) return;
    const sync = () => {
      const dark = root.dataset.theme === 'dark';
      button.setAttribute('aria-pressed', String(dark));
      button.setAttribute('aria-label', dark ? '切換淺色模式' : '切換深色模式');
    };
    button.hidden = false;
    sync();
    button.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      manual = true;
      try { localStorage.setItem(key, root.dataset.theme); } catch { /* Page-only theme. */ }
      sync();
    });
    preference.addEventListener('change', event => {
      if (!manual) { root.dataset.theme = event.matches ? 'dark' : 'light'; sync(); }
    });
  });
})();
