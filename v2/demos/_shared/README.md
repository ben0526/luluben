# Project Import System 0.1

獨立商業作品共用 CSS；與 `v2/css/` 作品集外層分離，不是舊網頁直接套用的 reset。搭配 `../import-study/` 參考。既有 `v2/PROJECT-IMPORT.md` 仍有效。

## 使用方式
每件作品位於 `v2/demos/<project-id>/`，在 HTML 依序引用 `../_shared/css/tokens.css`、`base.css`、`layout.css`、`components.css`，最後載入作品自己的 `project.css`。body 加上 `pi-page`。以 `pi-` class 新建或逐段移植，避免直接覆蓋歷史 CSS。共享 CSS 只適用於獨立 demo，不要載入作品集外層。

- `tokens.css`: `--pi-*` 品牌色、字體、間距、容器上限、圓角；在個別 `project.css` 的 `.pi-page` 中覆寫。
- `base.css`: 基本文字與圖片、鍵盤焦點。
- `layout.css`: `pi-container` (1200px 內容上限、流體邊距)、`pi-section`、`pi-grid` (auto-fit)、`pi-split` (768px 以上雙欄)、`pi-stack`、`pi-cluster`。
- `components.css`: `pi-button`、`pi-card`、`pi-label`、可捲動且可聚焦的 `pi-table-wrap`、`pi-faq`。原生 details 的 name 群組在支援瀏覽器中互斥，其他瀏覽器可獨立展開。

## 真實作品處理清單
1. 原始檔案保存在 Git 外的備份；先確認展示權、移除內部網址、個資、金鑰、追蹤及表單。勿將未審查的 ASPX 整包加入公開 Git。
2. ASPX 若含 MasterPage、伺服器端控制項、資料繫結等，需取得可公開的渲染 HTML 或自行重建內容。不能僅改副檔名。
3. 盤點 HTML/CSS/JS、圖片、字型、影片和第三方程式。將路徑改成相對路徑；本地資源優先。各案依需求保留互動，避免複製不必要套件。
4. 比對舊版截圖、保留作品的品牌主視覺；逐段重構間距、容器、文字、按鈕、列表、表格與 FAQ。調整品牌色後重新確認文字及焦點對比。
5. 於 320/375/768/1024/1440px 測試、Console、Network、鍵盤、Reduced Motion、iframe 裝置模式及 GitHub Pages 子路徑。表格允許局部橫向捲動，整頁不得溢出。
6. 更新 `v2/data/projects.js` 的真實作品資料與 `detail.demo`，依既有 Viewer 的路徑解析規則使用 `demos/<project-id>/index.html`（詳見現有資料）。未經審查的作品不接入 Viewer。

## 此版範圍
`import-study` 是新製作的示意頁，不是公司作品或翻新前後案例。未修改現有首頁、作品資料與 Viewer，也沒有加入 ASPX 自動轉換器、報名功能或外部依賴。共用規範需經首件真實作品驗證後再擴充。
