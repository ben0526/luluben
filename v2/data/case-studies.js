// Optional case-study blocks, paths relative to v2/. No client assets in this registry.
export const caseStudies = {
  'commercial-web': {
    title: 'From structure to rhythm.',
    intro: '以原創 Ideas in motion 版型研究為例，展示如何由資訊骨架建立閱讀節奏。以下是設計示意，不是實際客戶改版或成效研究。',
    blocks: [
      { type: 'text', title: 'Start with the structure.', text: '先整理主要訊息，再透過標題、留白與明確的操作入口建立視覺層級。讓訪客在不同裝置上都能快速理解頁面重點。' },
      { type: 'compare', title: 'Space changes everything.', text: '同一組示意內容的兩種排版：左側是密集配置，右側是加入留白與主次層級的配置。拖曳滑桿比較差異。', before: {src:'media/case-study/layout-before.svg',alt:'密集的示意版型，標題、圖像及資訊卡之間留白較少。'}, after: {src:'media/case-study/layout-after.svg',alt:'同一內容重新配置，主標題更醒目，區塊留白增加。'} },
      { type: 'story', title: 'A rhythm for reading.', text: '三個設計重點，桌機隨捲動切換視覺；手機以連續圖文呈現。', steps: [
        {title:'01 / Structure', text:'以清晰的容器和對齊規則建立骨架。', image:{src:'media/case-study/layout-before.svg',alt:'資訊骨架示意。'}},
        {title:'02 / Contrast', text:'以文字大小、色彩及視覺層級建立焦點。', image:{src:'media/case-study/layout-after.svg',alt:'加入主次層級的版型。'}},
        {title:'03 / Adapt', text:'相同的閱讀邏輯延伸至不同裝置，內容能隨空間重新排列。', image:{src:'media/case-study/layout-responsive.svg',alt:'桌機及手機版型配置示意。'}}
      ]}
    ]
  },
  'interface-design': {
    title: 'A flow, not just screens.',
    intro: 'Fieldnotes 是原創 UI 示意研究。透過探索、閱讀細節及儲存確認三個畫面，展示 Prototype Player 的操作流程；並非已上線產品。',
    blocks: [
      {type:'text',title:'One clear next step.',text:'每個畫面都安排明確的下一步：探索首頁進入路線、閱讀細節後加入計畫、完成後返回探索。這是互動設計示例，未進行使用者測試。'},
      {type:'gallery', title:'Three moments.', text:'與下方可操作原型使用相同的畫面素材。', images:[
        {src:'lab/prototype/screens/discover.svg',alt:'Fieldnotes 探索首頁',caption:'01 / Discover'},
        {src:'lab/prototype/screens/detail.svg',alt:'河岸路線詳細頁',caption:'02 / Route details'},
        {src:'lab/prototype/screens/saved.svg',alt:'儲存計畫完成頁',caption:'03 / Saved'}
      ]}
    ]
  }
};
