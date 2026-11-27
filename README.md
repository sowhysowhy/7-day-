# 七日星語

從英文文學短句出發的七日個人學習實驗。開啟首頁並按「開始七天實驗」即可啟動日期紀錄。

## 在本機開啟

```sh
python3 -m http.server 8000
```

前往 http://localhost:8000。語音使用瀏覽器的 Speech Synthesis API，裝置需要可用的英文語音。資料儲存在瀏覽器本機，切換裝置或清除網站資料會影響進度接續。

## 部署至 Vercel

在 Vercel 匯入此 GitHub 倉庫，使用 Other 框架預設和根目錄。專案不需安裝依賴或執行建置。
