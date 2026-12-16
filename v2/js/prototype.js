import { prototypes } from '../data/prototypes.js';
export function mountPrototype(root, definition) {
  const get = selector => root.querySelector(selector);
  const screen = get('[data-screen]'), image = get('[data-screen-image]'), hotspots = get('[data-hotspots]');
  const back = get('[data-back]'), reset = get('[data-reset]'), hints = get('[data-hints]'), index = get('[data-index]'), status = get('[data-status]');
  const screens = new Map(definition.screens.map(s => [s.id,s]));
  if (!screens.has(definition.start) || screens.size !== definition.screens.length) throw new Error('Invalid prototype screens');
  for (const s of screens.values()) {
    if (!(s.width>0 && s.height>0)) throw new Error('Invalid screen size');
    for (const h of s.hotspots) if (!screens.has(h.to) || ![h.x,h.y,h.w,h.h].every(Number.isFinite) || h.x<0 || h.y<0 || h.w<=0 || h.h<=0 || h.x+h.w>1.00001 || h.y+h.h>1.00001) throw new Error('Invalid hotspot');
  }
  let current = definition.start, history = [], showHints = true;
  const setHints = () => { hotspots.dataset.hints = String(showHints); hints.setAttribute('aria-pressed',String(showHints)); hints.textContent = `Hotspots: ${showHints?'On':'Off'}`; };
  function render(message='', restoreFocus=false) {
    const s = screens.get(current); const i = definition.screens.indexOf(s);
    image.src = s.image; image.alt = s.alt; image.width = s.width; image.height = s.height; screen.style.aspectRatio = `${s.width}/${s.height}`;
    hotspots.replaceChildren(...s.hotspots.map(h => {const b=document.createElement('button'); b.type='button'; b.className='pp-hotspot'; b.setAttribute('aria-label',h.label); b.title=h.label; Object.assign(b.style,{left:`${h.x*100}%`,top:`${h.y*100}%`,width:`${h.w*100}%`,height:`${h.h*100}%`}); b.addEventListener('click',()=>navigate(h.to,true)); return b;}));
    get('[data-count]').textContent=`${String(i+1).padStart(2,'0')} / ${String(screens.size).padStart(2,'0')}`;
    get('[data-screen-title]').textContent=s.title; get('[data-screen-description]').textContent=s.description;
    back.disabled=history.length===0;
    for(const b of index.querySelectorAll('button')) {if(b.dataset.id===current)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');}
    status.textContent=message||`目前畫面：${s.title}`;
    screen.classList.remove('pp-enter'); void screen.offsetWidth; screen.classList.add('pp-enter');
    if(restoreFocus) hotspots.querySelector('button')?.focus({preventScroll:true});
  }
  function navigate(id,focus=false) { if(id===current || !screens.has(id))return; history.push(current);current=id;render('',focus); }
  for(const [i,s] of definition.screens.entries()){const li=document.createElement('li');const b=document.createElement('button');b.type='button';b.dataset.id=s.id;const t=document.createElement('span');t.textContent=`${String(i+1).padStart(2,'0')} / ${s.title}`;const arrow=document.createElement('span');arrow.textContent='↗';arrow.setAttribute('aria-hidden','true');b.append(t,arrow);b.addEventListener('click',()=>navigate(s.id));li.append(b);index.append(li);const pre=new Image();pre.src=s.image;}
  image.addEventListener('error',()=>{status.textContent='畫面圖片無法載入，請檢查資源路徑。';});
  back.addEventListener('click',()=>{if(history.length){current=history.pop();render('已回到 '+screens.get(current).title);if(back.disabled)reset.focus({preventScroll:true});}});
  reset.addEventListener('click',()=>{history=[];current=definition.start;render('已重新開始。');});
  hints.addEventListener('click',()=>{showHints=!showHints;setHints();});setHints();render();
}
for(const root of document.querySelectorAll('[data-prototype]')) {const definition=prototypes[root.dataset.prototype];if(definition)mountPrototype(root,definition);}
