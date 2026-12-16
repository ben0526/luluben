import { categories, projects, localPreview } from '../data/projects.js';

const base = new URL('../', import.meta.url);
const art = {
  browser: '<div class="mock-browser"><div class="mock-bar">•••</div><div class="mock-web"><strong>Ideas<br>in motion.</strong><i></i></div></div>',
  phones: '<div class="phone-pair"><div class="mock-phone"><b>Good<br>design.</b><i></i></div><div class="mock-phone"><b>Make<br>it clear.</b><i></i></div></div>',
  type: '<div class="cover-type">Form<span>&amp;</span><br>function<span>.</span></div>',
  orbit: '<div class="cover-orbit"><i></i><i></i><i></i><b>LAB.</b></div>'
};
const tones = new Set(['sage', 'sand', 'blue', 'ink']);
function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
export function localUrl(path) {
  if (typeof path !== 'string' || !path.trim()) return null;
  try {
    const url = new URL(path, base);
    return url.origin === base.origin && url.pathname.startsWith(base.pathname) ? url.href : null;
  } catch { return null; }
}
export function createCard(project, index) {
  const number = String(index + 1).padStart(2, '0');
  const card = element('article', 'project-card');
  card.dataset.category = project.category;
  card.dataset.projectId = project.id;
  const target = localUrl(project.href || `pages/project.html?id=${encodeURIComponent(project.id)}${localPreview ? "&preview=local" : ""}`);
  const content = target ? element('a', 'project-link') : card;
  if (target) { content.href = target; card.append(content); }
  const cover = element('div', 'project-cover');
  if (project.localOnly) cover.classList.add('local-project-cover');
  const tone = project.cover.tone;
  if (tones.has(tone)) cover.classList.add(tone);
  const image = project.cover.type === 'image' && localUrl(project.cover.src);
  if (image) {
    const img = element('img', 'project-image');
    img.src = image;
    img.alt = project.cover.alt || '';
    img.loading = index > 1 ? 'lazy' : 'eager';
    img.decoding = 'async';
    cover.append(img);
    img.addEventListener('error', () => {
      img.remove();
      cover.append(element('span', 'project-image-fallback', 'Image unavailable'));
    }, { once: true });
  } else {
    cover.setAttribute('aria-hidden', 'true');
    cover.append(element('span', 'cover-index', `${number} / ${project.label}`));
    // Only fixed, developer-authored illustration templates use HTML. Data uses textContent.
    const illustration = document.createElement('template');
    illustration.innerHTML = Object.hasOwn(art, project.cover.type) ? art[project.cover.type] : '';
    cover.append(illustration.content.cloneNode(true), element('span', 'cover-label', 'COVER STUDY'));
  }
  const caption = element('div', 'project-caption');
  const text = element('div');
  text.append(element('h3', '', project.title), element('p', '', project.description));
  caption.append(text, element('span', '', target ? `${number} ↗` : number));
  content.append(cover, caption);
  return card;
}
function mount(section) {
  const grid = section.querySelector('[data-project-grid]');
  const filter = section.querySelector('[data-project-filters]');
  const status = section.querySelector('[data-project-status]');
  if (!grid || !filter || !status) return;
  const cards = projects.map(createCard);
  const buttons = categories.map(category => {
    const button = element('button', '', category.label);
    button.type = 'button';
    button.dataset.filter = category.id;
    button.setAttribute('aria-pressed', 'false');
    return button;
  });
  function select(id) {
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === id)));
    let count = 0;
    cards.forEach(card => {
      card.hidden = id !== 'all' && card.dataset.category !== id;
      if (!card.hidden) count++;
    });
    status.textContent = `${count} / ${projects.length} ${localPreview ? "件作品與版型研究" : "件作品示意"}`;
  }
  if (localPreview && section.id === 'work') {
    const note = section.querySelector('.section-note');
    if (note) note.textContent = 'LOCAL PREVIEW / 本機作品與版型研究';
  }
  grid.replaceChildren(...cards);
  filter.replaceChildren(...buttons);
  buttons.forEach(button => button.addEventListener('click', () => select(button.dataset.filter)));
  select('all');
  filter.hidden = false;
  const fallback = section.querySelector('[data-project-fallback]');
  if (fallback) fallback.hidden = true;
}
document.querySelectorAll('[data-project-list]').forEach(mount);
