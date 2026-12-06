# 中葡職業技術學校｜初二級地理互動溫習平台（17人班級版）

本專案已預先配置好 **Vite + React + Tailwind CSS** 與 **GitHub Pages 自動部署設定**，可直接匯入 **Google Antigravity IDE** 進行編輯並連結 GitHub。

## 在 Antigravity 開啟步驟
1. 解壓縮本 ZIP 檔案到電腦本機資料夾。
2. 開啟 **Google Antigravity**，點擊左側 **New Project** → **Add Folder**，選擇解壓後的 `geo-quiz-antigravity` 資料夾。
3. 在終端機執行：
   ```bash
   npm install
   npm run dev
   ```
4. 如需連結 GitHub 並自動上線：
   - 在 Antigravity 連結您的 GitHub 帳號，將本專案推送（Push）至新的 Public Repository（分支名稱為 `main`）。
   - 前往 GitHub 專案的 **Settings → Pages**，將 **Source** 改為 **GitHub Actions**。
   - 等待 1-2 分鐘後，即可取得永久網址，直接開啟網頁生成學生版 QR Code 給全班 17 位同學用 iPad 掃碼登入。
