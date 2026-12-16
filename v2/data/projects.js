/* One source of truth for the portfolio and Lab. These are layout studies, not published projects. */
export const categories = [
  { id: 'all', label: 'All work' },
  { id: 'web', label: 'Web' },
  { id: 'ui', label: 'Interface' },
  { id: 'digital', label: 'Digital' },
  { id: 'creative', label: 'Creative' }
];

const studies = [
  {
    id: 'commercial-web', category: 'web', label: 'WEB',
    title: 'Commercial web design', description: '商業網頁 · 近期作品預留',
    cover: { type: 'browser', tone: 'sage' },
    detail: { summary: "商業網站的展示容器研究。以清晰的資訊層級、流體式版面及響應式內容為實驗重點。", tags: ["Web design", "Responsive layout", "HTML / CSS"], demo: 'demos/web-study/index.html' }
  },
  {
    id: 'interface-design', category: 'ui', label: 'UI',
    title: 'Interface design', description: 'UI / UX · Fieldnotes 互動原型研究',
    cover: { type: 'phones', tone: 'sand' },
    detail: { summary: "以原創 Fieldnotes 示意 App 測試探索、詳情及儲存確認三個畫面的操作流程。這是播放器研究，並非正式產品或既有 Figma 作品。", tags: ["Interface design", "UI / UX", "Prototype"], prototype: "fieldnotes" }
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

// Opt-in only, and only on the loopback interface. The local registry is never required for publication.
export const localPreview = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) && new URLSearchParams(location.search).get('preview') === 'local';
let entries = studies;
if (localPreview) {
  try {
    const { localProjects } = await import('../local-preview/projects.js');
    if (!Array.isArray(localProjects)) throw new Error('Invalid local registry');
    entries = [...localProjects, ...studies.filter(p => !localProjects.some(local => local.replaces === p.id))];
  } catch (error) {
    console.warn('Local preview registry unavailable; using layout studies.', error);
  }
}
export const projects = entries;
