# 專案交接 — `go-9x9`

## 目標與使用情境
- 輕量級純 JS 9×9 圍棋 Web App（MIT 授權），適用手機直向（`390×844`）與桌機橫向（`1280×800`），支援單人對 6 級 AI、同機雙人、線上 P2P 4 碼開房＋最多 8 人觀戰、名局打譜／詰棋與擺殘局。

## 使用者已確認的偏好、專案例外及原因
- **規則**：中國數子法（Tromp-Taylor 面積計分）、預設貼目 `7.5`（可切換 `0 / 5.5 / 6.5 / 7.5`）、單劫＋全局同形禁止（Positional Superko）、禁止自殺手、雙 Pass 後點擊死子群組確認結算。
- **憲法 9 項核對**：9 項全部 100% 實作，無任何省略；僅依圍棋規則在走步列補入 `⏭ 停著`（Pass）與雙 Pass 點目確認條。
- **雙版本策略**：輕量版 `go-9x9`（MIT）＋ 特級大師版 `go-9x9-master`（KataGo v8 `b6c96` 神經網路）。

## 檔案分工、資料保存、版本與快取機制
- `engine.js`：9×9 圍棋規則引擎、64-bit Zobrist Positional Superko、中國數子法點目、SGF 與文字棋譜雙向編解碼、D4 對稱工具。
- `ai.js`：純 JS MCTS + RAVE + 3×3 棋型 + 叫吃／逃子戰術護欄 + `opponentLevel` 勝率調整 + Monte Carlo 死子預估。
- `classics.js`：12 題 9 路名局、開局定石、死活詰棋與手筋題庫。
- `pvp.js` / `qr.js` / `app.js` / `locales.js`（18 語系）/ `style.css`。
- 版本：`v001`（本機預覽版，尚未 `git init` / `git commit` / 發布）。

## 本機預覽、測試、建置及發布指令
- 區網預覽：`node tools/preview.mjs 4192 --lan 192.168.1.25`（已啟動：`http://192.168.1.25:4192`）
- 離線打包：`node tools/offline.mjs`
- 規範驗證：`node --test tools/verify.mjs`（11/11 PASS）
- 6 道品質驗收：`node tools/audit-go.mjs` + `node tools/audit-mutation.mjs`（12/12 KILLED）
- 分級校準：`node tools/calibrate-levels.mjs 20`

## 已測項目與結果、實機待測項目
- Gate 1（獨立 Reference Model 差分）：1,200 局 / 60,291 手 / 855 提子 / 0 差異 PASS。
- Gate 2（不變量、Undo/Redo、SGF 往返、D4 8 對稱）：PASS。
- Gate 3（12 題經典題庫 legality、L3–L6 叫吃／逃子 0% 漏殺、`opponentLevel` 單調）：PASS。
- Gate 4（隔離環境 12 題定向突變）：12/12 (100% KILLED) PASS。
- Gate 5（P2P 故障注入與死子共識驗證）：PASS。
- Gate 6（`verify.mjs` 11/11 + 桌機 `1280×800` & 手機 `390×844` 實機瀏覽器 E2E）：0 錯誤、0px 溢出、QR `<svg>` 188×188 實機渲染 PASS。
- L1–L6 校準：L2vL1 90%、L3vL2 85%、L4vL3 90%、L5vL4 70%、L6vL5 75%；L4–L6 100% 確定性；P95 延遲 L1–L5 ≤ 50.4ms、L6 172.8ms。

## 下一步
- 等待使用者於 `http://192.168.1.25:4192` 試玩確認並明確指示「發布」後，再執行 `git init`、首次提交、`gh` 推送與 `webApps` 公開目錄登記。
