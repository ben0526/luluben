# Project Import Audit 0.1

本工具只讀取指定資料夾，不安裝 npm 套件、不執行來源程式、不連線、不修改檔案。適用 Node.js 22。它是匯入前的盤點，而非 ASPX 轉檔器或安全掃描器。

## PowerShell

```powershell
cd F:\DEV\luluben
node .\v2\tools\import-audit.mjs "F:\DEV\portfolio-backup\get\0708093 法警網頁新稿\Court_Policeman"
```

路徑請依實際資料夾修改，使用引號包住含空格的路徑。也可以直接指定一件新作品的資料夾。

## 主要標記

- `SERVER_SIDE`：ASPX 指令、控制項、PostBack，需手動確認靜態化。
- `FORM_OR_API`：表單或 API 呼叫線索，先確認能否安全改為展示模式。
- `SENSITIVE_FILE_REVIEW` / `CREDENTIAL_OR_TRACKING_REVIEW`：可能含私人或內部內容；不是已確認的憑證或洩漏。
- `FIXED_WIDTH_REVIEW` / `INLINE_STYLE_REVIEW` / `LEGACY_LAYOUT_REVIEW`：重構候選，不代表一定要刪除。
- `MISSING_LOCAL_REFERENCE` / `PATH_CASE_MISMATCH` / `OUTSIDE_PROJECT`：相對路徑檢查；跨資料夾共用資源可能是合理的。
- `ABSOLUTE_OR_SERVER_PATH` / `DYNAMIC_REFERENCE` / `EXTERNAL_REFERENCE`：部署子路徑及外部依賴需人工檢查。
- `LARGE_MEDIA`：超過 1 MiB 的圖片或影音，評估壓縮。
- `ENCODING_REVIEW`：非 UTF-8 檔案嘗試 Big5 解碼，需人工確認編碼。

報告僅列出類別、檔案相對路徑、行號及少數統計，不列出原始碼行或網址參數。仍可能含敏感檔名，請勿直接提交報告到公開 GitHub。若需提供報告給協作者，先檢查並去識別。每類最多 12 筆範例，另列總次數；同一行同一規則只計一次。

## 限制

以規則及正規表示式進行初步盤點，可能誤報或漏報；不解析完整 HTML/CSS/ASPX 語法，不執行 JavaScript、不追蹤動態 URL、srcset、base href、不檢查網路連線、實際版面或完整的秘密資訊。跳過符號連結、常見依賴資料夾及大於 5 MiB 的文字來源。原始作品、公開授權、公司內部資料、瀏覽器功能及 RWD 仍需人工驗收。
