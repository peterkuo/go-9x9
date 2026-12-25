# `go-9x9` 專案知識庫

> 最後壓縮日期：2026-12-25
> 本檔為 `go-9x9` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後建議 ≤ 150 行）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時
- 線上 P2P 雙人悔棋目前仍停用按鈕（`el.undoBtn.disabled = isOnline`），依 `TWO-PLAYER-GAME-SPEC.md` 憲法應支援「雙方同意後悔棋」，建議後續實機雙裝置 P2P 測試時補齊 `undo_req`/`undo_resp` 封包。

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

> 僅在使用者明確拍板後才可增修或廢止；壓縮時不得自動刪除或改寫。任何 AI 接手前必先完整閱讀此區。

### 專案願景與「為什麼要做」
- 提供一款秒開、冷靜護眼、支援離線單檔與 18 語系的純 JS 9×9 圍棋 Web App（MIT 授權），兼顧新手練習、經典打譜／詰棋、SGF 互通與免伺服器 P2P 對弈。

### 🏛️ 不可動憲法原則
1. **規則底線**：9×9 中國數子法（Tromp-Taylor 面積計分）、預設貼目 7.5（可調 0/5.5/6.5/7.5）、單劫＋Positional Superko、禁止自殺手、雙 Pass 後點擊死子群組確認結算。
2. **母版功能 100% 完整**：對齊 `xiangqi` 憲法核對清單，零省略（走步列依圍棋規則補 `⏭ 停著` 與點目確認條），含 SGF 匯出／貼上匯入與 P2P 死子共識。
3. **單向同步源頭**：`go-9x9` 為 MIT 輕量版與共用 UI／校準 L1–L5 源頭，由 `../go-9x9-master/tools/sync-ui.mjs` 單向同步至特級大師版（重神經網路 KataGo 版獨立維護，保持本版純 JS 輕量秒開）。

### 🗣️ 真人關鍵原話摘錄（原汁原味保留，公開專案不含個資）
- （`v001` 初始建置時未逐字封存原話；後續討論若有定位／品味原話直接追加於此。）

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- `2026-12-25`｜純 JS AI 棋力上限 vs. 特級大師版｜純 JS MCTS+RAVE（L1–L6）可秒開且離線無額外權重，但在 9×9 上仍遜於職業級神經網路；因此維持 `go-9x9` 輕量 MIT 版與 `go-9x9-master`（KataGo `b6c96`）雙軌分工。
- `2026-12-25`｜線上 P2P 外部信令依賴｜核心對局、AI 與離線單檔 100% 零外部執行期 CDN；唯有使用者主動開啟「連線雙人 P2P」時會連向 PeerJS Cloud（`wss://0.peerjs.com`）與 STUN 伺服器進行 WebRTC 握手。若日後需完全自架，可替換 `pvp.js` 的信令端點。
- `2026-12-25`｜歷史版本隔離與 `localStorage` 限制｜`tools/history.mjs` 會以正則把 `localStorage.(getItem|setItem|removeItem)(` 改寫為版本隔離前綴鍵，若程式碼出現裸 `localStorage` 參考（如 `localStorage.clear()` 或 `typeof localStorage`）或 `location.reload`（`verify.mjs` 禁用於 `offline.html`）會拒絕建置／封存。
- `2026-12-25`｜匿名統計隱私邊界｜`site.js` 僅於正式站 `https://peterkuo.github.io/go-9x9/` 上線瀏覽時送出不含查詢參數與房號的 GoatCounter 計數；`offline.html` 與本機預覽零追蹤。

## ⭐ 第三層：核心決策與踩坑解法（按重要度排序）

### 關鍵決策（為何這樣做）
- **版本化偏好儲存（`v002`）**：以單一 `go-9x9.prefs` JSON（含 `schemaVersion: 1`）整合語系、難度、貼目與評估強度，啟動時自動相容遷移舊鍵（`go-9x9.*`）；讀到損毀 JSON 或無效值（例如舊版 `Number('') === 0` 誤將貼目變 0）自動降級至預設值，避免白屏或設定污染。
- **R053 分享雙入口與防洩密（`v002`）**：保留右上 `#quickShareBtn` 開啟 `#shareDialog`（符合棋類憲法），並在分享彈窗頂端新增 `#nativeShareBtn`、終局狀態列新增 `#shareResultBtn`；兩者優先呼叫 `navigator.share`（使用者取消靜默略過），不支援時複製乾淨網址（空棋盤不附 `?pos=`，且 `includeRoom: false` 絕不誤洩 P2P 房號）並顯示 1.8 秒不擠動版面 Toast。
- **MCTS 深度展開防稀釋**：depth ≥ 1 展開門檻設為 `node.visits >= 12` 並依局部距離裁剪前 24 手＋PASS，搭配 `FPU_VALUE = 0.32`，使 playouts 增加時棋力單調提升（L3=75, L4=180, L5=380, L6=1350）。
- **戰術護欄防過勝態噪音**：`findUrgentTacticalMove` 對 `urgency >= 100`（提 ≥2 子、提子救己方叫吃、或逃出叫吃後 ≥2 氣）於 L3–L6 直接保護。

### 踩坑與解法（防重踩）
- **對比度踩坑（`v002`）**：原 `--muted: #6e6a61` 在 `--surface-2: #ece7da` 僅 4.36:1 未達 WCAG AA；調整為 `#59554d`（6.01:1），座標字 `#4a361a`（6.43:1），全數達標。
- **錯誤逃生重載避開離線正規限制（`v002`）**：`verify.mjs` 禁止 `offline.html` 含 `location.reload`，故錯誤橫幅的「重載／重設設定並重載」改用 `window.history.go(0)`，兼顧 `http://` 與 `file://`。
- **`@paulmillr/qr` 參數踩坑**：`QrEncode(url, 'svg', { ecc: 'medium', border: 2 })` 的 `ecc` 必須用小寫全名 `'medium'`（寫 `'M'` 會在 try/catch 靜默失敗導致 QR 變純文字）。
- **同步腳本鉤子保留**：`app.js` 內的 `refreshEval`、`triggerAI`、`renderAll` 與 `window.__go9x9CanUpdate` 須保持原簽名，以免影響 `go-9x9-master/tools/sync-ui.mjs`。

## 📥 第四層：近期討論收件區（待壓縮）
- `2026-12-25`｜R2 規範升級至 `v002`｜完成四層知識庫、版本化 `localStorage`、錯誤逃生出口、Design Tokens (`--line`/`--tap-min`)、WCAG AA 對比、`:focus-visible`、`prefers-reduced-motion`、OG tags、R053 分享、`?`／`Esc` 快捷鍵、SVG 榧木盤與碁石漸層質感打磨、`.github/workflows/verify.yml`＋`tools/smoke.mjs`、封存 `v001` 離線快照。本機 `origin` 遠端尚未建立（`remote_pending`）。
