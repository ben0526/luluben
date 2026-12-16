import { projects, localPreview } from '../data/projects.js';
import { createCard, localUrl } from './projects.js';
import { caseStudies } from '../data/case-studies.js';
import { mountCaseStudy } from './case-study.js';
const $ = id => document.getElementById(id);
const id = new URLSearchParams(location.search).get('id');
if (localPreview) {
  for (const a of document.querySelectorAll('a[href="../"], a[href="../#work"]')) {
    const url = new URL(a.getAttribute('href'), location.href);
    url.searchParams.set('preview', 'local'); a.href = url.href;
  }
}
const index = projects.findIndex(p => p.id === id);
const project = projects[index];
if (!project) {
  $('viewer-message').textContent = '找不到這件作品，請返回作品列表。';
} else {
  document.title = `${project.title} — LULUBEN`;
  $('project-kicker').textContent = `${String(index + 1).padStart(2, '0')} / ${project.label}`;
  $('project-title').textContent = project.title;
  $('project-description').textContent = project.description;
  $('project-summary').textContent = project.detail?.summary || project.description;
  if (project.localOnly) {
    document.querySelector('.viewer-label').textContent = 'LOCAL PREVIEW / 原貌保留版';
    document.querySelector('#viewer-demo > p').textContent = '本機歷史作品展示，保留原始美術與互動。課程資訊與操作按鈕不代表現行服務。';
  }
  const card = createCard(project, index);
  $('project-cover').append(card.querySelector('.project-cover'));
  for (const tag of project.detail?.tags || []) { const li = document.createElement('li'); li.textContent = tag; $('project-tags').append(li); }
  const next = projects[(index + 1) % projects.length];
  $('project-next').textContent = `${next.title} ↗`;
  $('project-next').href = `?id=${encodeURIComponent(next.id)}${localPreview ? '&preview=local' : ''}`;
  $('project-detail').hidden = false;
  if (id === 'interface-design') {
    const link = document.createElement('a');
    link.className = 'viewer-back';
    link.href = `ui-showcase.html${localPreview ? '?preview=local' : ''}`;
    link.textContent = 'Explore interface showcase ↗';
    const row = document.createElement('p'); row.className = 'viewer-note'; row.append(link);
    $('preview-section').before(row);
  }
  if (id === 'creative-lab') {
    const link = document.createElement('a');
    link.className = 'viewer-back';
    link.href = `creative-showcase.html${localPreview ? '?preview=local' : ''}`;
    link.textContent = 'Explore creative development ↗';
    const row = document.createElement('p'); row.className = 'viewer-note'; row.append(link);
    $('preview-section').before(row);
  }
  $('viewer-message').hidden = true;
  const narrative = project.detail?.caseStudy || (Object.hasOwn(caseStudies, id) ? caseStudies[id] : null);
  if (mountCaseStudy($('case-study'), narrative)) $('preview-kicker').textContent = '03 / EXPERIENCE';
  const url = localUrl(project.detail?.demo);
  if (project.detail?.prototype) {
    try {
      const [{ mountPrototype }, { prototypes }] = await Promise.all([
        import('./prototype.js'), import('../data/prototypes.js')
      ]);
      const key = project.detail.prototype;
      if (!Object.hasOwn(prototypes, key)) throw new Error('Unknown prototype');
      mountPrototype($('viewer-player'), prototypes[key]);
      $('preview-title').textContent = 'Interactive prototype.';
      $('preview-caption').textContent = '互動原型 / Clickable screens';
      $('viewer-unavailable').hidden = true;
      $('viewer-prototype').hidden = false;
    } catch (error) {
      $('viewer-unavailable').textContent = '原型暫時無法載入，請確認 Prototype Lab 已安裝。';
      console.warn('Prototype unavailable:', error);
    }
  } else if (url) {
    const frame = $('viewer-frame'); const device = $('viewer-device');
    $('viewer-unavailable').hidden = true; $('viewer-demo').hidden = false;
    $('viewer-external').href = url; frame.src = url;
    const controls = [...document.querySelectorAll('[data-device][aria-pressed]')];
    for (const button of controls) button.addEventListener('click', () => {
      device.dataset.device = button.dataset.device;
      controls.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    });
    const updateSize = () => { $('viewer-size').textContent = `${frame.clientWidth} × ${frame.clientHeight}px`; };
    new ResizeObserver(updateSize).observe(frame); updateSize();
    $('viewer-reload').addEventListener('click', () => { frame.src = url; });
  }
}
