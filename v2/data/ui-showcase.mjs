export const uiProjects = Object.freeze([
  {id:'personal-trainer',title:'Personal Trainer',category:'Fitness / Training',description:'健身與個人訓練介面'},
  {id:'gotravel',title:'GoTravel',category:'Travel / Discovery',description:'旅遊探索介面'},
  {id:'grocery',title:'Grocery',category:'Shopping / Grocery',description:'生鮮購物介面'},
  {id:'furniture',title:'Furniture',category:'Lifestyle / Shopping',description:'家具購物介面'}
]);
const str = (v,max=500) => typeof v==='string' && v.trim().length>0 && v.length<=max;
const assert = (ok,msg) => {if(!ok)throw new Error(msg);};
export function validateManifest(raw, id, base) {
  assert(uiProjects.some(p=>p.id===id),'Unknown project');
  assert(raw && raw.id===id && Array.isArray(raw.screens) && raw.screens.length>=1 && raw.screens.length<=40,'Invalid manifest');
  assert(str(raw.summary,3000),'Missing summary');
  const root=new URL(`../local-preview/ui-showcase/${id}/`,base);
  const keys=new Set();
  const screens=raw.screens.map(s=>{
    assert(s && str(s.id,64) && /^[a-z0-9-]+$/.test(s.id) && !keys.has(s.id),'Invalid/duplicate screen ID');keys.add(s.id);
    assert(str(s.title,120) && str(s.alt,500) && str(s.description,1000),'Missing screen text');
    assert(Number.isInteger(s.width)&&Number.isInteger(s.height)&&s.width>=100&&s.height>=100&&s.width<=6000&&s.height<=6000,'Invalid screen size');
    assert(typeof s.file==='string' && /^[a-zA-Z0-9][a-zA-Z0-9_-]*\.(png|webp|jpe?g)$/i.test(s.file),'Invalid image file');
    assert(Array.isArray(s.hotspots)&&s.hotspots.length<=40,'Invalid hotspots');
    const hotspots=s.hotspots.map(h=>{assert(h&&str(h.label,120)&&str(h.to,64)&&[h.x,h.y,h.w,h.h].every(Number.isFinite)&&h.x>=0&&h.y>=0&&h.w>0&&h.h>0&&h.x+h.w<=1.00001&&h.y+h.h<=1.00001,'Invalid hotspot');return {label:h.label,to:h.to,x:h.x,y:h.y,w:h.w,h:h.h};});
    return {id:s.id,title:s.title,alt:s.alt,description:s.description,width:s.width,height:s.height,image:new URL(s.file,root).href,hotspots};
  });
  assert(keys.has(raw.start)&&screens.every(s=>s.hotspots.every(h=>keys.has(h.to))),'Unknown screen target');
  const palette=raw.palette??[];assert(Array.isArray(palette)&&palette.length<=12&&palette.every(c=>c&&str(c.name,60)&&typeof c.hex==='string'&&/^#[0-9a-f]{6}$/i.test(c.hex)),'Invalid palette');
  const typography=raw.typography??[];assert(Array.isArray(typography)&&typography.length<=8&&typography.every(t=>str(t,120)),'Invalid typography');
  const story=raw.story??[];assert(Array.isArray(story)&&story.length<=12&&story.every(b=>b&&str(b.title,120)&&str(b.text,3000)),'Invalid story');
  return {summary:raw.summary,prototype:{start:raw.start,screens},palette:palette.map(c=>({name:c.name,hex:c.hex})),typography,story};
}
