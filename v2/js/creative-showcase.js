import {creativeProjects,validateGallery} from '../data/creative-showcase.mjs';
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;if(cls)node.className=cls;return node;};
const params=new URLSearchParams(location.search);
const local=['localhost','127.0.0.1','[::1]'].includes(location.hostname)&&params.get('preview')==='local';
const link=id=>{const p=new URLSearchParams();if(id)p.set('id',id);if(local)p.set('preview','local');return `creative-showcase.html${p.size?'?'+p:''}`;};
for(const a of document.querySelectorAll('[data-home],[data-work],a[href="../lab/motion/"],a[href="../lab/prototype/"]'))if(local){const u=new URL(a.getAttribute('href'),location.href);u.searchParams.set('preview','local');a.href=u.href;}
$('creative-back').href=link();
for(const p of creativeProjects){const a=el('a',undefined,'creative-card');a.href=link(p.id);a.append(el('span',p.category,'eyebrow'),el('h3',p.title+' ↗'),el('p','DEVELOPMENT RECORD / 待補素材','muted'));$('creative-cards').append(a);}
function cards(id,items){for(const x of items){const c=el('div',undefined,'creative-card');c.append(el('h3',x.title),el('p',x.text,'muted'));$(id).append(c);}}
const id=params.get('id');
if(id!==null){$('creative-library').hidden=true;$('creative-back').hidden=false;const p=creativeProjects.find(p=>p.id===id);
 if(!p){$('creative-title').textContent='Project not found.';$('creative-summary').textContent='找不到指定作品。';$('creative-status').hidden=false;$('creative-status').textContent='請返回自主研發作品列表。';}
 else{document.title=`${p.title} — LULUBEN`;$('creative-title').textContent=p.title;$('creative-summary').textContent=p.summary;$('creative-overview').textContent=p.overview;
 for(const t of p.tags)$('creative-tags').append(el('li',t));cards('creative-features',p.features);cards('creative-system',p.system);
 for(const x of p.journey){const li=el('li');li.append(el('h3',x.title),el('p',x.text,'muted'));$('creative-journey').append(li);}$('creative-detail').hidden=false;
 if(local){try{const res=await fetch(new URL(`../local-preview/creative-showcase/${p.id}/project.json`,import.meta.url),{cache:'no-store'});if(res.status!==404){if(!res.ok)throw new Error('Gallery unavailable');const screens=validateGallery(await res.json(),p.id,import.meta.url);for(const s of screens){const f=el('figure'),img=el('img');img.alt=s.alt;img.width=s.width;img.height=s.height;img.loading='lazy';img.decoding='async';const caption=el('figcaption',s.title);img.addEventListener('error',()=>{img.hidden=true;caption.textContent=s.title+' · 圖片無法載入';});f.append(img,caption);img.src=s.image;$('creative-gallery').append(f);}$('creative-gallery').hidden=false;$('creative-gallery-note').textContent='本機操作截圖 / 左右滑動瀏覽。';}}catch(e){$('creative-gallery-note').textContent='本機截圖設定無法載入，請檢查 project.json。';console.warn('Creative gallery:',e);}}
 }
}
