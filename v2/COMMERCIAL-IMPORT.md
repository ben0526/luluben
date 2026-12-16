# Commercial Import 1.0 — 本機商業作品建檔

只新增工具，沿用既有 Project Cover、Viewer、分類及 `import-audit.mjs`。所有未授權作品先留在本機；不自動轉換 ASPX、不複製原始公司檔案、不送網路請求、不執行 Git add。Git 排除不是存取控制，HTTP server 應只綁定 127.0.0.1。不要把原始 ASPX、憑證、後端程式或客戶個資放到可由瀏覽器讀取的目錄。正式公開需要獨立授權、內容及安全檢查。

## 一次性連接

在專案根目錄執行：

```powershell
node .\v2\tools\commercial-import.mjs init
```

確認 `LOCAL_REGISTRY_READY` 後，先備份 `v2/local-preview/projects.js` 到網站根目錄以外，再於該檔最末尾加入（僅一次，原本記帳士資料保留）：

```js
import { importedProjects } from './imported-projects.js';
localProjects.push(...importedProjects);
```

原本的 `localProjects` 是已匯出的陣列；此方式不改動共用 `v2/data/projects.js`。如本機自訂了同名 commercial-* ID，先避免重複。正常公開模式不會載入這個本機登錄檔。新登錄的項目追加在原本本機作品之後，不取代任何版型研究。

## 建立下一件作品

```powershell
node .\v2\tools\commercial-import.mjs new web-study-02
```

生成：
- `v2/local-preview/commercial-imports/web-study-02/project.json`：名稱、描述、摘要、標籤、封面檔名、alt、裁切與人工審查狀態。
- `v2/demos/local-web-study-02/index.html`：佔位 HTML，尚未登錄。

請將已審查的靜態 HTML/CSS/JS 及必要素材放在第二個目錄；封面放在第一個目錄。預設 cover.webp，也可修改 coverFile 為 cover.png、cover.jpg、cover.jpeg 或 cover.avif。建議 1600×1000 px。先對站外的原始檔案用既有唯讀工具盤點：

```powershell
node .\v2\tools\import-audit.mjs "原始作品資料夾的完整路徑"
```

手動移除 ASPX server code、表單提交、追蹤及公司共用外框，核對外部資源及各種裝置的實際畫面。審查完成才填好 project.json 並把 reviewed 改為 true（僅代表人工確認本機展示，不代表取得公開授權）。

```powershell
node .\v2\tools\commercial-import.mjs register web-study-02
node .\v2\tools\commercial-import.mjs list
```

重新整理 `http://localhost:5500/v2/?preview=local`；詳細頁 ID 為 commercial-web-study-02。修改 project.json 後再次 register 即更新，不重複增加。取消展示但保留檔案：

```powershell
node .\v2\tools\commercial-import.mjs unregister web-study-02
```

## 驗收與限制

```powershell
node .\v2\tools\commercial-import.test.mjs
git ls-files -- v2/local-preview v2/demos/local-web-study-02
git check-ignore -v v2/local-preview/ v2/demos/local-web-study-02/
```

前一項 Git 清單應空白，後一項應顯示排除規則。若有 tracked 路徑或缺少 ignore，工具停止。請一次執行一個工具指令，不要並行修改登錄。工具只做路徑、必要欄位、封面存在、佔位 HTML 和 Git 檢查；不保證圖檔有效、HTML 無惡意內容、外部連線已移除、或畫面正常。實際轉換與瀏覽器驗收仍需人工。不要直接在 public branch 提交私人素材。`imported-projects.js` 由工具維護，不手動編輯。
