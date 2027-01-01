# 年年來紅豆餅

Python Flask 單頁式品牌形象網站，學期作業範例。日式和風、六款商品均一價20元，買五送一（任選六個100元）。不包含實際訂購、付款及會員系統。

## 在 Google Antigravity 開啟

1. 解壓縮專案 ZIP。
2. 開啟 Google Antigravity，選擇 Open Folder，指定解壓縮後的 `niannian-redbean-cake` 資料夾（含 app.py）。
3. 使用終端機執行以下指令。先確認已安裝 Python 3.12 與 Git。

### Windows PowerShell

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m flask --app app run --debug
```

不需要變更 PowerShell 指令碼執行政策，也不需要啟用虛擬環境。

### Linux / macOS

```bash
python3.12 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m flask --app app run --debug
```

瀏覽 http://127.0.0.1:5000 。開發伺服器使用 Ctrl+C 結束。

## 架構

- app.py：Flask 路由、JSON 讀取、推薦商品篩選、台灣時區營業狀態。
- data/products.json：六種商品，可直接編輯。
- data/shop.json：店家資料、營業日與時段。
- templates：Jinja2 HTML 模板。
- public：靜態圖片、CSS、JavaScript；Flask 本機由根路徑提供，Vercel 由靜態資源機制提供。
- tests：營業時間邊界、首頁、圖片與商品資料測試。

營業狀態先由 Python 判斷，JavaScript 再以指定台灣時區更新，不使用排程或 API。星期一至五 14:00（含）到18:00（不含），週末公休；未納入國定假日及臨時公休。

## 測試

Windows：

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements-dev.txt
.\.venv\Scripts\python.exe -m pytest -q
```

macOS/Linux：改用 `.venv/bin/python`。

## 上傳 GitHub

1. 登入 https://github.com/new 並建立空 Repository，建議命名 niannian-redbean-cake。不要先新增 README 或 .gitignore。
2. 在專案根目錄執行（替換 YOUR_USERNAME）：

```bash
git init
git add .
git commit -m "Initial website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/niannian-redbean-cake.git
git push -u origin main
```

## Vercel 部署

1. 到 https://vercel.com/new 使用 GitHub 登入，授權選定 Repository。
2. Import 專案，Framework Preset 確認 Flask，Root Directory 指向含 app.py 的根目錄。
3. Build Command、Output Directory 保持預設，不需環境變數。
4. Deploy 完成後開啟 Vercel 指派網址，測試首頁、圖片、營業狀態及手機版。
5. 後續 git push main 即可觸發部署（取決於 Vercel 已連結的 Production Branch 設定）。

官方文件：https://vercel.com/docs/frameworks/backend/flask

## 注意事項

- 商品及店家品牌故事是依作業需求撰寫的展示文案，人氣推薦是預設推薦，不是銷售統計。
- 商品照片為 AI 生成示意圖，並非實際店家商品照片；地址由使用者提供。
- 聯絡資訊是待填寫模板，未使用未經確認的真實電話或社群帳號。
- 若未取得店家授權，請保留頁尾「學期作業展示網站」標示。
- CSS 宣告 Noto 字體系列並提供系統替代字型；無外部字型連線需求。

若已安裝 Node.js，可選擇執行前端邏輯測試（不需 npm 安裝）：

```bash
node --test tests/test_frontend.cjs
```

此測試使用 DOM 替身檢查營業狀態與手機選單邏輯，不能取代真實瀏覽器的畫面檢查。

## 初始驗收結果

- Python：4 項測試通過。
- Node.js：2 項前端邏輯測試通過。
- Chromium：1440px 電腦版及 390px 手機版已開啟檢查，圖片正常載入，無水平溢出或 JavaScript 錯誤，手機選單可開關。
- GitHub 與 Vercel：尚未建立或部署，需由使用者依上述步驟完成。
