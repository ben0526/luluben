# Project import / 作品移植規範 0.1

- 原始 ASPX、HTML、CSS、JS、圖片保持獨立備份，不直接覆寫。
- 先確認公開授權、移除個資、內部 URL、登入與付款及不需要的追蹤程式；公開 Git 分支不是私人備份。
- ASPX 靜態化需逐案確認 MasterPage、UserControl、server-side expressions、postbacks、API 及執行期內容。不可僅改副檔名。
- 每件作品獨立存放於 `demos/<project-id>/`，使用相對路徑。頁內 CSS 可重構 token、base、layout、components；不強制套用作品集外殼的配色。可在 iframe 預覽，避免樣式污染。
- 共用詳細頁 `pages/project.html?id=<project-id>`，作品資料在 `data/projects.js`。`detail.demo` 指向已審查的獨立靜態入口；`cover` 設定封面。此版本展示資料均為示意。導入真實作品時需更新示意標籤、文案與內容欄位。
- iframe sandbox allow-scripts，刻意不允許同源、表單、彈窗或頂層跳轉；需同源 API 的作品先做安全靜態模擬。直接開啟 demo 則不具 iframe 隔離，只能放已審查的靜態作品。
- 驗收：本機 HTTP、GitHub Pages 子路徑、窄螢幕、鍵盤操作、Console、相對資源、網路依賴、作品展示正確性。真實作品另做授權審查。
