/* Native motion primitives. No CDN; enhance only when available. */
export const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const animations = new WeakMap();
export function reveal(group, {duration = 600, stagger = 90, distance = "55%"} = {}) {
  const nodes = [...group.querySelectorAll('[data-reveal]')];
  nodes.forEach((node, i) => {
    animations.get(node)?.cancel();
    if (motionPreference.matches || typeof node.animate !== 'function') return;
    const animation = node.animate([
      {opacity:0,transform:`translateY(${distance})`},
      {opacity:1,transform:'translateY(0)'}
    ], {duration,delay:i*stagger,easing:'cubic-bezier(.2,.75,.25,1)',fill:'backwards'});
    animations.set(node,animation);
  });
}
export function observeReveal(group, options) {
  if (!('IntersectionObserver' in window) || motionPreference.matches) return;
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); reveal(group, options); }
  },{threshold:0.18});
  observer.observe(group);
  return () => observer.disconnect();
}
export function cancelReveal(group) {
  group.querySelectorAll('[data-reveal]').forEach(node => animations.get(node)?.cancel());
}
export const clamp01 = n => Math.max(0,Math.min(1,n));
