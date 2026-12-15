/* Home-only enhancement. Project renderer mounts before motion setup. */
import './projects.js';
import { motionPreference, observeReveal, cancelReveal } from './motion.js';
const groups = [];
const stops = [];
function enhance(group, options) {
  if (!group) return;
  groups.push(group);
  const stop = observeReveal(group, options);
  if (stop) stops.push(stop);
}
const navigation = performance.getEntriesByType('navigation')[0];
const startAtTop = (!location.hash || location.hash === '#top') && navigation?.type !== 'back_forward';
if (startAtTop) enhance(document.querySelector('.hero'), {duration:650,stagger:100,distance:'24px'});
for (const card of document.querySelectorAll('#work .project-card')) {
  const cover = card.querySelector('.project-cover');
  if (!cover) continue;
  cover.dataset.reveal = '';
  enhance(card,{duration:440,stagger:0,distance:'12px'});
}
// A filter change should never leave a hidden or stale reveal in progress.
function stopMotion() { stops.forEach(stop=>stop()); groups.forEach(cancelReveal); }
document.querySelector('#work [data-project-filters]')?.addEventListener('click', event=>{
  if (event.target.closest('button[data-filter]')) stopMotion();
});
document.addEventListener('focusin', event=>{if(event.target.closest('.project-card')) stopMotion();});
motionPreference.addEventListener('change', event=>{if(event.matches) stopMotion();});
