/* Shared cover renderer — all paths are relative to v2/. */
const base = new URL('../', import.meta.url);
const art = {
  browser: '<div class="mock-browser"><div class="mock-bar">•••</div><div class="mock-web"><strong>Ideas<br>in motion.</strong><i></i></div></div>',
  phones: '<div class="phone-pair"><div class="mock-phone"><b>Good<br>design.</b><i></i></div><div class="mock-phone"><b>Make<br>it clear.</b><i></i></div></div>',
  type: '<div class="cover-type">Form<span>&amp;</span><br>function<span>.</span></div>',
  orbit: '<div class="cover-orbit"><i></i><i></i><i></i><b>LAB.</b></div>'
};
const tones = new Set(['sage', 'sand', 'blue', 'ink']);
const fits = new Set(['cover', 'contain']);
const defaults = { web:'browser', ui:'phones', digital:'type', creative:'orbit' };
function node(tag, cls, text) {
  const el = document.createElement(tag); el.className = cls;
  if (text !== undefined) el.textContent = text;
  return el;
}
export function coverUrl(path, localOnly = false, localPreview = false) {
  if (typeof path !== 'string' || !path.trim() || /[%\\?#\u0000-\u0020]/.test(path) || path.startsWith('/') || /^[a-z][a-z\d+.-]*:/i.test(path)) return null;
  if (path.split('/').some(p => p === '..' || p === '.')) return null;
  try {
    const url = new URL(path, base);
    if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return null;
    const relative = url.pathname.slice(base.pathname.length);
    if (!/\.(webp|png|jpe?g|avif|svg|gif)$/i.test(relative)) return null;
    if (/^(local-preview\/|demos\/(?:accounting-2026(?:-original)?|local-[^/]+)\/)/i.test(relative) && !(localOnly && localPreview)) return null;
    return url.href;
  } catch { return null; }
}
export function focusValue(value, fallback = '50% 50%') {
  return Array.isArray(value) && value.length === 2 && value.every(n => typeof n === 'number' && Number.isFinite(n) && n >= 0 && n <= 100) ? `${value[0]}% ${value[1]}%` : fallback;
}
export function createCover(project, index, localPreview = false) {
  const config = project.cover || {};
  const cover = node('div', 'project-cover');
  if (project.localOnly) cover.classList.add('local-project-cover');
  cover.classList.add(tones.has(config.tone) ? config.tone : 'sage');
  const number = String(index + 1).padStart(2, '0');
  function illustration(type, failed = false) {
    cover.replaceChildren();
    delete cover.dataset.coverImage;
    cover.dataset.coverState = failed ? 'fallback' : 'study';
    cover.setAttribute('aria-hidden', 'true');
    const tpl = document.createElement('template');
    tpl.innerHTML = Object.hasOwn(art, type) ? art[type] : art.browser;
    cover.append(node('span','cover-index',`${number} / ${project.label || 'WORK'}`),tpl.content.cloneNode(true),node('span','cover-label',failed ? 'COVER UNAVAILABLE' : 'COVER STUDY'));
  }
  const fallback = Object.hasOwn(art, config.fallback) ? config.fallback : (Object.hasOwn(defaults, project.category) ? defaults[project.category] : 'browser');
  if (config.type !== 'image') {
    illustration(Object.hasOwn(art, config.type) ? config.type : fallback, !Object.hasOwn(art, config.type));
    return cover;
  }
  const url = coverUrl(config.src, project.localOnly, localPreview);
  if (!url) { illustration(fallback, true); return cover; }
  cover.dataset.coverImage = '';
  cover.dataset.coverState = 'loading';
  const fit = fits.has(config.fit) ? config.fit : 'cover';
  cover.dataset.coverFit = fit;
  const detailFit = fits.has(config.detailFit) ? config.detailFit : (project.localOnly ? 'contain' : fit);
  cover.style.setProperty('--cover-fit', fit);
  cover.style.setProperty('--cover-detail-fit', detailFit);
  cover.style.setProperty('--cover-focus', focusValue(config.focus));
  cover.style.setProperty('--cover-detail-focus', focusValue(config.detailFocus, focusValue(config.focus)));
  const img = node('img', 'project-image');
  img.alt = typeof config.alt === 'string' ? config.alt : '';
  img.loading = index > 1 ? 'lazy' : 'eager'; img.decoding = 'async';
  img.addEventListener('load', () => { cover.dataset.coverState = 'ready'; }, { once:true });
  img.addEventListener('error', () => illustration(fallback, true), { once:true });
  cover.append(img); img.src = url;
  return cover;
}
