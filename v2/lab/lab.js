/* Local design studies; no storage beyond the shared theme, no external dependencies. */
(() => {
  'use strict';
  const root = document.documentElement;
  const syncTokens = () => {
    const styles = getComputedStyle(root);
    document.querySelectorAll('[data-token]').forEach(el => {
      const value = styles.getPropertyValue(el.dataset.token).trim();
      el.textContent = value || el.dataset.token;
    });
  };
  syncTokens();
  new MutationObserver(syncTokens).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  const desktop = matchMedia('(min-width: 1024px)');
  const tablet = matchMedia('(min-width: 600px)');
  const syncGrid = () => {
    document.querySelector('#grid-info').textContent = `${innerWidth} PX / ${desktop.matches ? '12' : tablet.matches ? '8' : '4'} COLUMNS`;
  };
  syncGrid();
  window.addEventListener('resize', syncGrid, { passive: true });
  document.querySelectorAll('[data-demo]').forEach(button => {
    button.addEventListener('click', () => { document.querySelector('#button-result').textContent = button.dataset.demo; });
  });
  const filters = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('[data-category]')];
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let count = 0;
    cards.forEach(card => {
      card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
      if (!card.hidden) count++;
    });
    document.querySelector('#filter-result').textContent = `${count} 件封面示意`;
  }));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('[data-motion]').forEach(button => button.addEventListener('click', () => {
    const target = button.closest('.lab-motion-card').querySelector('.lab-motion-stage > *');
    const status = document.querySelector('#motion-result');
    target.classList.remove('is-playing');
    if (reduced.matches) { status.textContent = '已依系統設定略過動畫。'; return; }
    void target.offsetWidth;
    target.classList.add('is-playing');
    status.textContent = button.dataset.motion === 'micro' ? 'Micro-interaction 已播放。' : 'Editorial reveal 已播放。';
  }));
})();
