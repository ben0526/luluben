/* One source of truth for the portfolio and Lab. These are layout studies, not published projects. */
export const categories = [
  { id: 'all', label: 'All work' },
  { id: 'web', label: 'Web' },
  { id: 'ui', label: 'Interface' },
  { id: 'digital', label: 'Digital' },
  { id: 'creative', label: 'Creative' }
];

export const projects = [
  {
    id: 'commercial-web', category: 'web', label: 'WEB',
    title: 'Commercial web design', description: '商業網頁 · 近期作品預留',
    cover: { type: 'browser', tone: 'sage' },
    detail: { summary: "商業網站的展示容器研究。以清晰的資訊層級、流體式版面及響應式內容為實驗重點。", tags: ["Web design", "Responsive layout", "HTML / CSS"], demo: 'demos/web-study/index.html' }
  },
  {
    id: 'interface-design', category: 'ui', label: 'UI',
    title: 'Interface design', description: 'UI / UX · 互動原型預留',
    cover: { type: 'phones', tone: 'sand' },
    detail: { summary: "介面設計與手機畫面展示的版型研究，未來可加入 Figma 原型與操作流程。", tags: ["Interface design", "UI / UX", "Prototype"] }
  },
  {
    id: 'digital-experience', category: 'digital', label: 'DIGITAL',
    title: 'Digital experience', description: '視覺與互動 · 精選作品預留',
    cover: { type: 'type', tone: 'blue' },
    detail: { summary: "字體、色彩及數位視覺編排的展示研究。", tags: ["Typography", "Visual design", "Digital experience"] }
  },
  {
    id: 'creative-lab', category: 'creative', label: 'LAB',
    title: 'Creative lab', description: '自主研發 · 實驗作品預留',
    cover: { type: 'orbit', tone: 'ink' },
    detail: { summary: "創意開發與實驗性互動的展示研究。", tags: ["Creative development", "Motion", "Experiments"] }
  }
];
/* Future real work: cover: { type: 'image', src: 'media/cover.webp', alt: '...' }, href: 'pages/project.html'. Paths are relative to v2/. */
