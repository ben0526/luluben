import { localUrl } from './projects.js';
const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (typeof text === 'string') node.textContent = text;
  return node;
};
function picture(data, className = '') {
  const url = localUrl(data?.src);
  if (!url) return null;
  const img = el('img', className);
  img.src = url; img.alt = data.alt || ''; img.loading = 'lazy'; img.decoding = 'async';
  return img;
}
function comparison(block) {
  const before = picture(block.before, 'cs-before');
  const after = picture(block.after, 'cs-after');
  if (!before || !after) return null;
  const wrap = el('div', 'cs-comparison');
  const stage = el('div', 'cs-compare-stage');
  const mask = el('div', 'cs-compare-mask'); mask.append(before);
  const line = el('div', 'cs-compare-line'); line.setAttribute('aria-hidden','true');
  const left = el('span','cs-compare-label cs-compare-left','BEFORE');
  const right = el('span','cs-compare-label cs-compare-right','AFTER');
  stage.append(after, mask, line, left, right);
  const control = el('label','cs-range');
  const name = el('span','','Before / After');
  const range = el('input'); range.type='range'; range.min='0'; range.max='100'; range.value='50';
  range.setAttribute('aria-label','比較前後版型，調整 Before 可見比例');
  const output = el('output','','50%'); output.setAttribute('aria-hidden','true');
  const update = () => {stage.style.setProperty('--split',`${range.value}%`);output.textContent=`${range.value}%`;range.setAttribute('aria-valuetext',`Before ${range.value}%`);};
  range.addEventListener('input', update); update();
  control.append(name,range,output); wrap.append(stage,control);
  return wrap;
}
function gallery(block) {
  const grid=el('div','cs-gallery');
  for(const item of block.images || []) {
    const img=picture(item); if(!img)continue;
    const figure=el('figure','cs-figure'); figure.append(img,el('figcaption','eyebrow',item.caption || item.alt || ''));grid.append(figure);
  }
  return grid;
}
function story(block) {
  const steps=(block.steps || []).filter(s=>localUrl(s.image?.src)); if(!steps.length)return null;
  const wrap=el('div','cs-story'); const stage=el('div','cs-story-stage'); stage.setAttribute('aria-hidden','true');
  const visual=picture(steps[0].image); visual.alt=''; const marker=el('p','eyebrow cs-story-marker',`01 / ${String(steps.length).padStart(2,'0')}`);stage.append(visual,marker);
  const list=el('div','cs-story-steps');
  const nodes=steps.map(s=>{const node=el('div','cs-story-step');const img=picture(s.image,'cs-story-inline');node.append(img,el('h4','',s.title),el('p','',s.text));list.append(node);return node;});
  wrap.append(stage,list);
  let active=-1, scheduled=false;
  const sync=()=>{scheduled=false;if(!wrap.isConnected)return;const mid=innerHeight*.55;let next=0;nodes.forEach((n,i)=>{if(n.getBoundingClientRect().top<=mid)next=i;});if(next===active)return;active=next;visual.src=localUrl(steps[next].image.src);marker.textContent=`${String(next+1).padStart(2,'0')} / ${String(steps.length).padStart(2,'0')}`;nodes.forEach((n,i)=>n.classList.toggle('is-current',i===next));};
  const schedule=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(sync);}};
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});schedule();
  return wrap;
}
export function mountCaseStudy(root, data) {
  if (!root || !data || !Array.isArray(data.blocks) || !data.blocks.length) return false;
  root.replaceChildren();
  root.append(el('p','eyebrow','02 / CASE STUDY'),el('h2','',data.title || 'The story.'),el('p','cs-intro',data.intro || ''));
  for (const block of data.blocks) {
    if (!['text','compare','gallery','story'].includes(block.type)) continue;
    const section=el('section','cs-block'); const head=el('div','cs-block-head');
    head.append(el('h3','',block.title),el('p','',block.text));section.append(head);
    const body=block.type==='compare'?comparison(block):block.type==='gallery'?gallery(block):block.type==='story'?story(block):null;
    if(body)section.append(body); root.append(section);
  }
  root.hidden=false;return true;
}
