# UI Showcase 1.0

入口 `v2/pages/ui-showcase.html?preview=local`，亦可由 Interface design 詳細頁的 Explore interface showcase 開啟。四件作品先預留，Fieldnotes demo 是既有的示意 App，並非正式 Figma 作品。共用 prototype.js 與 case-study.js，不修改既有播放器、首頁、作品資料或 Contact。

## 日後匯入（現在不用執行）

先確定 localhost server 僅綁定 127.0.0.1，並以 Git 確認 `v2/local-preview/` 未追蹤且已排除。不要將未授權的 Figma 素材、個資或憑證放入公開目錄。Git 排除不是 HTTP 存取控制。

```powershell
git check-ignore -v v2/local-preview/ui-showcase/personal-trainer/project.json
git ls-files -- v2/local-preview
```

手動建立 `v2/local-preview/ui-showcase/<id>/`，把 `v2/tools/ui-showcase.example.json` 複製為其中的 `project.json`，修改 id 與實際內容，再把 Figma 匯出的 PNG、WebP 或 JPEG 放在同一資料夾。四個 id：personal-trainer、gotravel、grocery、furniture。檔名只接受 ASCII 英數、底線、連字號及指定副檔名；不接受外部 URL、SVG、子資料夾或上層路徑。寬高為實際圖片像素，熱區座標為相對完整畫面的 0–1 比例。例如 x:0.1,y:0.8,w:0.8,h:0.1,to:'detail'（實際 JSON 需雙引號）。每個跳轉目標必須存在。無熱區可先用空陣列，播放器仍可用畫面索引切換。palette、typography、story 為選填；不填即不顯示。色碼格式 #RRGGBB。完整 Figma 原型的動畫、變數、拖曳等不會自動轉換；現有播放器只模擬畫面跳轉。

本機指定作品網址例：`http://localhost:5500/v2/pages/ui-showcase.html?id=personal-trainer&preview=local`。只有 loopback hostname 加 preview=local 才讀取私人 JSON，普通模式不讀取。素材尚未準備時顯示待匯入提示。四個索引入口是固定的預留入口，不代表內容已發布。圖片檔案是否存在及實際尺寸需人工檢查。未修改 Figma 原稿、未嵌入外部服務、未上傳任何素材。

## 驗收

```powershell
node --test .\v2\tools\ui-showcase.test.mjs
```

以 Fieldnotes demo 測試圖庫、熱區、Back、Restart、畫面索引、提示開關、流程列表、色彩與敘事、手機與深色模式，再從原 Interface design 詳細頁進入並返回首頁。瀏覽器模組載入須經 HTTP，不能直接雙擊 HTML。正式發布前再決定四件作品內容及公開權限。
