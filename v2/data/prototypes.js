// Hotspot coordinates are normalized fractions of the full exported screen (0–1).
const screen = name => new URL(`../lab/prototype/screens/${name}.svg`, import.meta.url).href;
export const prototypes = {
 fieldnotes: {start:'discover', screens:[
  {id:'discover',title:'Discover',description:'從探索首頁選擇一條週末路線。',image:screen('discover'),alt:'Fieldnotes 探索首頁，顯示河岸步道路線卡片與 Explore 按鈕。',width:390,height:760,hotspots:[{label:'查看河岸路線',x:20/390,y:213/760,w:350/390,h:290/760,to:'detail'},{label:'Explore route',x:20/390,y:550/760,w:350/390,h:56/760,to:'detail'}]},
  {id:'detail',title:'Route details',description:'閱讀路線細節，再選擇加入週末計畫。',image:screen('detail'),alt:'河岸步道路線詳細資料，包含返回與 Save to my plan 按鈕。',width:390,height:760,hotspots:[{label:'返回探索首頁',x:14/390,y:34/760,w:50/390,h:48/760,to:'discover'},{label:'Save to my plan',x:20/390,y:630/760,w:350/390,h:58/760,to:'saved'}]},
  {id:'saved',title:'Saved to plan',description:'完成示意操作，可回到探索首頁重新體驗。',image:screen('saved'),alt:'已加入計畫的確認畫面，以及 Back to discover 按鈕。',width:390,height:760,hotspots:[{label:'Back to discover',x:20/390,y:575/760,w:350/390,h:58/760,to:'discover'}]}
 ]}
};
