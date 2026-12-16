import { uiProjects, validateManifest } from '../data/ui-showcase.mjs';
import { prototypes } from '../data/prototypes.js';
import { mountPrototype } from './prototype.js';
import { mountCaseStudy } from './case-study.js';
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const params=new URLSearchParams(location.search);
const local=['localhost','127.0.0.1','[::1]'].includes(location.hostname)&&params.get('preview')==='local';
const link=(id)=>{const p=new URLSearchParams();if(id)p.set('id',id);if(local)p.set('preview','local');return `ui-showcase.html${p.size?'?'+p:''}`;};
for(const a of document.querySelectorAll('[data-home],[data-work]'))if(local){const u=new URL(a.getAttribute('href'),location.href);u.searchParams.set('preview','local');a.href=u.href;}
$('ui-back').href=link();$('ui-demo').href=link('fieldnotes-demo');
for(const [i,p] of uiProjects.entries()){const a=el('a',undefined,'ui-entry');a.href=link(p.id);a.append(el('span',`0${i+1} / ${p.category}`,'eyebrow'),el('h3',p.title+' ↗'),el('p',p.description),el('span','PROJECT SLOT / 待匯入','ui-entry-status'));$('ui-cards').append(a);}
function show(data){
  const proto=data.prototype;mountPrototype($('ui-player'),proto);
  const lookup=new Map(proto.screens.map(s=>[s.id,s]));
  for(const [i,s] of proto.screens.entries()){
    const f=el('figure');const frame=el('div',undefined,'pp-phone');const img=el('img');img.src=s.image;img.alt=s.alt;img.width=s.width;img.height=s.height;img.loading='lazy';img.decoding='async';frame.append(img);f.append(frame,el('figcaption',`${String(i+1).padStart(2,'0')} / ${s.title}`));$('ui-gallery').append(f);
    for(const h of s.hotspots)$('ui-flow').append(el('li',`${s.title} → ${lookup.get(h.to).title} · ${h.label}`));
  }
  if(!$('ui-flow').childElementCount)$('ui-flow').append(el('li','尚未設定互動熱區。'));
  for(const c of data.palette){const item=el('div',undefined,'ui-swatch');const swatch=el('div');swatch.style.backgroundColor=c.hex;item.append(swatch,el('p',c.name),el('p',c.hex,'eyebrow'));$('ui-palette').append(item);}
  for(const t of data.typography)$('ui-type').append(el('li',t));
  $('ui-tokens').hidden=!(data.palette.length||data.typography.length);
  if(data.story.length && mountCaseStudy($('ui-story'),{title:'The story.',blocks:data.story.map(b=>({type:'text',...b}))})) $('ui-story').querySelector('.eyebrow').textContent='05 / CASE STUDY';
  $('ui-summary').textContent=data.summary;$('ui-content').hidden=false;$('ui-status').hidden=true;
}
const id=params.get('id');
if(id){
  $('ui-library').hidden=true;$('ui-back').hidden=false;
  const p=uiProjects.find(p=>p.id===id);const status=$('ui-status');status.hidden=false;
  if(id==='fieldnotes-demo'){
    $('ui-title').textContent='Fieldnotes / demo.';
    show({summary:'播放器與展示系統驗收用示意作品，並非四套正式 Figma 作品。',prototype:prototypes.fieldnotes,palette:[{name:'Demo accent',hex:'#C7F36B'},{name:'Demo canvas',hex:'#F5F4EF'}],typography:['示意展示字型：Sans-serif'],story:[{title:'展示架構驗收',text:'此處示範如何呈現設計敘事；正式作品的設計理念將在匯入後填寫。'}]});
  }else if(!p){$('ui-title').textContent='Project not found.';status.textContent='找不到作品，請返回列表。';}
  else{
    $('ui-title').textContent=p.title+'.';$('ui-summary').textContent=p.description;document.title=`${p.title} — LULUBEN`;
    status.textContent='作品尚未匯入。正式畫面、操作流程及設計敘事將於素材準備完成後加入。';
    if(local){try{const url=new URL(`../local-preview/ui-showcase/${p.id}/project.json`,import.meta.url);const response=await fetch(url,{cache:'no-store'});if(response.status!==404){if(!response.ok)throw new Error('Manifest unavailable');show(validateManifest(await response.json(),p.id,import.meta.url));}}catch(error){status.textContent='本機作品資料無法載入，請檢查 project.json 格式及畫面路徑。';console.warn('UI showcase:',error);}}
  }
}
