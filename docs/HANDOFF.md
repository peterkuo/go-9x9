# 專案交接 — `go-9x9`

## 目標與使用情境
- 輕量級純 JS 9×9 圍棋 Web App（MIT 授權），適用手機直向（`390×844`）與桌機橫向（`1280×800`），支援單人對 6 級 AI、同機雙人、線上 P2P 4 碼開房＋最多 8 人觀戰、名局打譜／詰棋、擺殘局與離線單檔。

## 使用者已確認的偏好、專案例外及原因
- **規則**：中國數子法（Tromp-Taylor 面積計分）、預設貼目 `7.5`（可切換 `0 / 5.5 / 6.5 / 7.5`）、單劫＋全局同形禁止（Positional Superko）、禁止自殺手、雙 Pass 後點擊死子群組確認結算。
- **憲法核對**：完整保留 `xiangqi` 基準功能，零省略；走步列依圍棋規則補入 `⏭ 停著` 與雙 Pass 點目確認條。
- **雙版本策略**：輕量版 `go-9x9`（MIT，同步源頭）＋ 特級大師版 `go-9x9-master`（KataGo `b6c96` 神經網路）。

## 檔案分工、資料保存、版本與快取機制
- 核心模組：`engine.js`（規則與 SGF/文字編解碼）、`ai.js`（MCTS+RAVE+戰術護欄）、`classics.js`（12 題題庫）、`pvp.js`（PeerJS WebRTC P2P）、`qr.js`、`locales.js`（18 語系）、`app.js`、`style.css`。
- **偏好儲存（`v002`）**：單一版本化 JSON 鍵 `go-9x9.prefs`（`schemaVersion: 1`，含語系、難度、貼目、評估強度），自動相容遷移舊鍵；損毀 JSON 或越界值安全降級不白屏。所有 `localStorage` 存取僅用 `getItem`/`setItem`/`removeItem` 並包 `try/catch`，相容 `history.mjs` 舊版儲存隔離。
- **錯誤逃生出口**：監聽 `window` `error`/`unhandledrejection`，異常時顯示低調固定橫幅（重載／重設設定並重載／關閉提示），正常遊玩零干擾；重載使用 `history.go(0)` 以符合離線單檔規範。
- **目前版本**：`v005`（Wave 2 對齊棋類 `v2` 憲法與 `R163` 護眼配色；`v001` 已封存至 `history/v001.html`）。
- **四層知識庫**：已升級至四層結構 [docs/KNOWLEDGE.md](KNOWLEDGE.md)。

## Wave 2 對齊紀錄（`v005`，2026-12-27）
- 補齊全域 `[hidden] { display: none !important; }`（R105）、將 `#language` 移入 `#helpDialog` 頂端（R100）、補齊精確 `https://peterkuo.github.io/webApps/` 回主頁連結（置於 `<!-- web:install -->` 外，R110；同步於 `tools/verify.mjs` 與 `tools/history.mjs` 精確白名單排除）、`t(key)` 安全 fallback（R095）。
- 手機直向（`≤859px`）改採 5 層 Flex 直列：頂列單行 `≤52px`、狀態列緊貼棋盤、`.board-stage { flex: 0 0 auto; }`、`#moveLog` 移至棋盤下方（`flex: 1 1 auto`）、`#playBar` 貼底鎖 `44px–56px`；修復 `mobile-vertical-overlap`（原 `.topbar=77px` / gap=`72px`）。
- 新增 **R163 護眼背景與功能區配色**（6 組校準預設色票＋自訂 `<input type="color">`，WCAG 亮度推導 `--surface`/`--surface-2`/`--line`/`--ink`/`--accent` 等，持久化於 `go-9x9.prefs`），深色模式同步轉暗並微降棋盤亮度（`brightness(0.93)`）；補齊 18 語系翻譯。
- 新增 `#evalBar` 細長勝率條（不擠移棋盤 `0px`）與 `?` 勝率依據說明；未改動 `engine.js` / `ai.js` / `pvp.js`。
- 驗收：`offline.html`（`v005`）已重建、`verify.mjs` **12/12 PASS**、`stability-lint` **0 error / 0 warn**、`stability-smoke` **8/8 gates PASS**。

## R2 規範升級與 UI 打磨（`v002`，對齊 `webapp-kit` `d6540e5`）
- **Design Tokens 與無障礙**：補齊 `--line`、`--tap-min: 44px`、全域 `:focus-visible`、主要互動控制項 ≥ `44×44px`、`@media (prefers-reduced-motion: reduce)`；修正 `--muted`（`#6e6a61` → `#59554d`，`6.01:1` on `--surface-2`）與棋盤座標（`#4a361a`，`6.43:1`）達 WCAG AA。
- **R053 分享與微互動**：保留右上 `#quickShareBtn` 開啟 `#shareDialog`；於 `#shareDialog` 頂端新增 `#nativeShareBtn`，終局狀態列新增 `#shareResultBtn`，優先呼叫 `navigator.share`、不支援時降級複製乾淨網址（空棋盤不帶 `?pos=`、`includeRoom: false` 不洩房號）並顯示 1.8s 自動淡出不擠版 Toast。補齊 `og:type`/`og:title`/`og:description`（`index.html` 另含 `og:url`/`og:image`）、`?` 開說明與 `Esc` 關錯誤橫幅、`aria-current="step"` 與 18 語系 `aria-label`/`title`。
- **視覺質感打磨**：SVG 棋盤新增自含漸層 `<defs>`（榧木紋理盤面、霧面黑子／蛤白子立體漸層與柔化接觸陰影），`#versions` 歷史版本摺疊區與錯誤橫幅風格統一。
- **CI 與煙霧測試**：新增 `.github/workflows/verify.yml`（執行 `verify.mjs`、`audit-go.mjs`、`tools/smoke.mjs` 與發布後遠端煙霧檢查）與 `tools/smoke.mjs`。

## 本機預覽、測試、建置及發布指令
- 離線打包：`node tools/offline.mjs`
- 規範驗證：`node --test tools/verify.mjs`（11/11 PASS）
- 引擎／不變量／戰術／P2P：`node tools/audit-go.mjs`（Gates 1, 2, 3, 5 PASS）
- 隔離突變測試：`node tools/audit-mutation.mjs`（`v001` 已驗 12/12 KILLED）
- 分級校準：`node tools/calibrate-levels.mjs 20`（`v001` 已驗 L1–L6 階梯單調）
- 區網預覽：`node tools/preview.mjs 4192 --lan 192.168.1.25`
- CI 瀏覽器煙霧測試：`node tools/smoke.mjs`（需先安裝 Playwright）

## GitHub 儲存庫、分支、Pages 來源與狀態
- 分支：`main`（本機獨立儲存庫）。
- 遠端：`origin` **尚未建立（`remote_pending`）**（前次紀錄因 GitHub `createRepository` 速率限制暫緩）。待額度冷卻後建立 `peterkuo/go-9x9`、推送 `main`、啟用 Pages 並同步 `webApps` 公開目錄。

## 已測項目與結果（`v002`）
- `node --check` 全部 12 支 JS ＋ `tools/smoke.mjs`：PASS。
- `index.html`（157 IDs）與 `offline.html`（149 IDs）：0 重複 `id`。
- `node --test tools/verify.mjs`：**11/11 PASS**。
- `node tools/audit-go.mjs`：**Gates 1–3 & 5 PASS**（1,200 局 / 60,291 手 / 0 差異）。
- 無頭 Edge CDP 煙霧測試：**33/33 PASS**（桌機 `1280×800`＋手機 `390×844` `en`/`zh-TW`/`ar` RTL＋離線單檔 `file://`；0 console/pageerror、0 失敗請求、0px 水平溢位、主要按鍵 ≥ 44×44px、R053 乾淨網址與 1.8s Toast、QR `<svg>` 188×188、`?` 快捷鍵、`history` v001、`localStorage` schema v1 還原與損毀 JSON 降級、錯誤逃生橫幅）。

## 已知限制與下一步
- `origin` 遠端尚未建立（`remote_pending`），本輪保留本機 `v002` commit，**未修改 `webApps` 公開清單**。
- 線上 P2P 雙人悔棋目前仍停用按鈕，待後續實機雙裝置 P2P 測試補齊雙方同意制 `undo_req`/`undo_resp`。
- 下一步：建立 GitHub `origin` 遠端並推送 `main`（觸發 `.github/workflows/verify.yml`），再由協調者統一批次同步 `webApps` 清單，並視需要將 `go-9x9` UI 單向同步至 `go-9x9-master`。

## 補推與公開上架紀錄（2026-12-26）
- **GitHub 儲存庫**：[peterkuo/go-9x9](https://github.com/peterkuo/go-9x9)（public，`main`）
- **正式網址 / Pages**：[https://peterkuo.github.io/go-9x9/](https://peterkuo.github.io/go-9x9/)（`main` / `/` 已啟用）
- **交付版本**：`v002`（程式提交 `60e510c691cffcf2c7fd59b04ea99063297a197e`，純交接紀錄不升版）
- **公開目錄佇列**：已投遞進 `webapp-kit` `directory-queue`，待全批補推完成後合批同步至 `webApps`。

## 審查修繕紀錄（`v003`，2026-12-26）
- **主頁減法與符號防破圖**：`#playBar` 精簡為兩列（列 1：悔棋／前進／停著／評估；列 2：新一局／模式），將 `#evalStrengthSelect` 移入 `#helpDialog`、`#swapBtn` 移入 `#modesDialog`；停著與打譜控制符號改為單色 inline `<svg>`；`#statusMeta` 與 `#scoringScoreLine` 補上 `tabular-nums`。
- **合併分享／SGF 彈窗與修分享烏龍**：刪除獨立 `#ioDialog` 與 `#modesDialog` 內重複的 `#notationModeBtn`，將 SGF／文字棋譜匯出與匯入折疊進 `#shareDialog`（`#sgfIoDetails`）；修正 `#showQrBtn` 傳入 `includeRoom: false`；`#setupShareBtn` 與 `#studyShareBtn` 改走 R053 原生 `shareLink`。
- **P2P 同步、重連與同意制悔棋**：`pvp.js` 實作 `guestReconnectTimer` 指數退避自動重連；`spectate_init`／`sync` 補齊 `finished`（`score`／`resign`／`timeout`）終局同步；實作線上雙人同意制悔棋（`undo_req`／`undo_resp`）。
- **體驗與防呆（含 R099）**：`ai.js` 新增 CSP 安全的時間切片非同步 `evaluateMovesAsync` 並於計算期間顯示「評估中…」消除主線凍結；詰棋「猜下一手」答對後 280ms 自動應手、答錯顯示 500ms 紅圈；擺殘局開局前攔截零氣死子並於循環切換鍵加上 `↻`；認輸與清空殘局盤面加入二次點擊防誤觸確認。
- **驗證結果（`v003`）**：`node tools/offline.mjs` 重建離線單檔、`node --test tools/verify.mjs` **11/11 PASS**、`node tools/audit-go.mjs` **Gates 1–3 & 5 PASS**、`stability-lint.mjs` **0 error / 0 warn**、`stability-smoke.mjs` **5/5 gates PASS**。

## R106 全面體檢與修繕紀錄（`v004`，2026-12-26）
1. **猜招防洩題＋兩段式提示**：進入猜招自動暫停並隱藏 AI 評估建議圈與勝率、鎖定 `#studyEvalBtn`（退出猜招、從此接手或換局／切換模式自動恢復原評估狀態）；新增 `#studyHintBtn`（`💡 提示`）支援第 1 下標示固定 3×3 九宮格區域方向、第 2 下標示正解落點，使用提示另計次且純命中率不灌水。
2. **經典名局庫完整性核對**：盤點 `classics.js` 共 12 題（皆 100% 合法）；3 局 `classic` 中盤攻防片段（`tengen-battle` 36 手、`crosscut-9x9` 28 手、`komoku-territory` 30 手）明確標註 `excerpt: true` 與「精彩片段／Excerpt／抜粋」及總手數說明，其餘 9 題定石／詰棋／手筋維持原樣。
3. **棋譜編號與 18 語系圍棋慣例對齊**：`#statusMeta` 由 `#0` 改為在地化「`0 手`／`第 {n} 手`／`第 {cur} / {total} 手`」（全 18 語系補齊），`#moveLog` 與 `#studyMoves` 補上 `第 N 手：{黑/白} {座標}` 無障礙標籤；修正繁中「正解步→正解手」「悔棋一步→悔棋一手」並補齊簡中 13 筆缺漏翻譯。
4. **引擎棋力宣稱誠實專業（18 語系＋`README.md`）**：移除 `高段／有段／유단자／大師／大师／Master` 等未換算段位／頭銜宣稱，改為 `熟練／強手／最強`（18 語系同步更新）；於 `soloAiDesc`、`evalExplain` 與 `README.md` 明述純 JS MCTS+RAVE 模擬次數（L4–L6 為 180/380/1,350）、時限（200/450/950 ms）與裝置效能變因，且無神經網路或 ELO/段位換算。
5. **首次預設難度改為 Lv.2**：`app.js` 預設難度改為 `2`（保留 `localStorage` 已存選擇優先）。
- **提交與發布**：`v004` 已完成本機提交並推送至 `origin/main`（GitHub Pages 自動部署，驗收全數通過）。

## 2026-12-29 · wave4 GO-9X9-P2-001

已修正「猜著前棋譜已顯示答案」。Chrome 本機與離線版回測及專案驗證 12 項通過，靜態檢查無新增項目。v006 僅本機預覽，未提交、未發布。

## T5 靜態回測 · v006

已處理 moreapps-id-nonstandard。Chrome 網頁與離線版、專案測試 12 項及 strict 通過。沿用本機候選，未提交、未發布。
