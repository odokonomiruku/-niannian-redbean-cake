# 年年來紅豆餅 — 開發規範

- 維持 Flask、Jinja2、原生 CSS 與 JavaScript，不新增資料庫或前端框架。
- 只做品牌資訊展示，不做登入、訂購、付款。
- 菜單與攤位資料存於 data/，圖片與靜態資源存於 public/。
- 營業狀態以 Asia/Taipei 時區為準：週一至週五 14:00–18:00，18:00 即休息。
- 保留學期作業與 AI 商品圖片的揭露標示，不新增未驗證的電話或真實營運資訊。
- 修改後執行 python -m pytest -q，並檢查手機版、CSS、圖片與導覽。
- 使用者需自行建立 GitHub Repository 與 Vercel 連結，不把秘密金鑰提交 Git。
