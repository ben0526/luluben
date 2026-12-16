export const creativeProjects = [{
  id:'biketrail', title:'BikeTrail / 鐵馬全紀錄', category:'PWA / PRODUCT DEVELOPMENT',
  summary:'自主研發的單車騎乘紀錄與路線探索工具。展示內容為研發歷程摘要，尚未加入實際截圖或公開產品連結。',
  overview:'將騎乘記錄、GPS 定位、歷史紀錄及路線探索整合成行動優先的介面，並持續調整真實騎乘時的操作體驗。',
  tags:['React','TypeScript','Vite','Tailwind CSS','Leaflet','PWA'],
  features:[{title:'Ride recording',text:'騎乘開始、暫停、結束，以及摘要與歷史紀錄。'},{title:'GPS & auto pause',text:'GPS 定位與自動暫停、恢復等騎乘狀態處理。'},{title:'Route exploration',text:'路線指南與地點資料的探索及瀏覽。'},{title:'Rider experience',text:'個人資料、成就與騎士舞台等互動研究。'}],
  system:[{title:'Interface',text:'React / TypeScript：行動介面與互動狀態。'},{title:'Location & maps',text:'GPS / Leaflet：定位及地圖相關展示。'},{title:'Ride logic',text:'騎乘狀態、暫停與恢復、紀錄資料。'},{title:'Build & delivery',text:'Vite / PWA：前端建置及應用體驗。'}],
  journey:[{title:'v1.0 / Ride basics',text:'建立騎乘操作、摘要及歷史紀錄。'},{title:'v1.1 / GPS development',text:'加入真實 GPS 與自動暫停等功能，逐步進行實測。'},{title:'Route guide & rider experience',text:'持續擴充路線資料、個人化介面及互動研究。'}]
}];
const validText=(v,max)=>typeof v==='string'&&v.trim().length>0&&v.length<=max;
export function validateGallery(raw,id,base){
  if(!creativeProjects.some(p=>p.id===id)||!raw||raw.id!==id||!Array.isArray(raw.screens)||raw.screens.length<1||raw.screens.length>40)throw new Error('Invalid gallery manifest');
  const root=new URL(`../local-preview/creative-showcase/${id}/`,base), seen=new Set();
  return raw.screens.map(s=>{
    if(!s||typeof s.file!=='string'||!/^[a-zA-Z0-9][a-zA-Z0-9_-]*\.(png|webp|jpe?g)$/i.test(s.file)||seen.has(s.file.toLowerCase())||!validText(s.title,120)||!validText(s.alt,500)||!Number.isInteger(s.width)||!Number.isInteger(s.height)||s.width<100||s.height<100||s.width>8000||s.height>8000)throw new Error('Invalid screen');
    seen.add(s.file.toLowerCase());return {title:s.title,alt:s.alt,width:s.width,height:s.height,image:new URL(s.file,root).href};
  });
}
