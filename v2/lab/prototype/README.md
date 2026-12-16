# Prototype Lab 0.1

開啟 `http://localhost:5500/v2/lab/prototype/`。本次僅新增檔案，不修改首頁、Viewer、作品資料或商業作品。

Fieldnotes 是原創示意 UI，不是真實產品或 Figma 匯出。三張 SVG 是 390×760 的完整畫面，使用共用 JS 疊加百分比熱區。

## 接入真實 Figma 作品
1. 匯出獲授權的完整 Frame（PNG/WebP/SVG），保持原始長寬比，不裁切。
2. 在 `v2/data/prototypes.js` 新增獨立 prototype id、start 與 screens。每個 screen 需 id/title/description/image/alt/width/height/hotspots。圖片 URL 可用 `new URL('相對資料檔路徑', import.meta.url).href`。
3. 熱區以畫面尺寸換算：x=left/width，y=top/height，w=hotspotWidth/width，h=hotspotHeight/height，to 為目標 screen id。
4. 使用同一份 HTML 結構與 data-prototype id，播放器會依資料切換。尚未整合 Project Viewer。

目前支援 screen-to-screen、歷史返回、重設、提示開關與索引；不支援表單輸入、Figma 智慧動畫、手勢或內嵌捲動。非實際 Figma prototype 匯入工具。

未獲公開授權的實際畫面不可放入公開 Git。先使用本機排除目錄，並確認 git ls-files 與 git check-ignore。
