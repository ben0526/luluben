import { projects } from '../data/projects.js';
import { createCard, localUrl } from './projects.js';
const $ = id => document.getElementById(id);
const id = new URLSearchParams(location.search).get('id');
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
  const card = createCard(project, index);
  $('project-cover').append(card.querySelector('.project-cover'));
  for (const tag of project.detail?.tags || []) { const li = document.createElement('li'); li.textContent = tag; $('project-tags').append(li); }
  const next = projects[(index + 1) % projects.length];
  $('project-next').textContent = `${next.title} ↗`;
  $('project-next').href = `?id=${encodeURIComponent(next.id)}`;
  $('project-detail').hidden = false;
  $('viewer-message').hidden = true;
  const url = localUrl(project.detail?.demo);
  if (url) {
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
