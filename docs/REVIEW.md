# 產品評審團審查意見：`go-9x9`

> 修繕進度：已於 v003 完成 Top 3 與關鍵 Bug 修繕
> 審閱日期：2026-12-26｜審閱模式：多觀點產品評審團（唯讀審閱，未修改任何程式碼）
> 綜合評分：**81 / 100**（🟡 75-89 堪用待打磨）｜美學 87 · 介面合理性 76 · 極簡 74 · 傳播 83 · 護城河 82
> 一句總評：規則與和風視覺底子極佳，卻被雙套匯出選單、手機三排操作牆、同步評估凍屏與 P2P 半成品拖成工程師工具箱。

---

## 1. 一句總評與五維短評

> **一句總評**：內功深厚、規則零瑕疵的極簡圍棋底子，卻被「功能全塞進首屏＋雙套匯出選單＋同步卡頓評估＋P2P 半成品漏洞」拖累成工程師工具箱。

| 評審維度 | 分數 | 一句短評 |
|---|---:|---|
| 🎨 美學氣質 | **87** | 暖米紙底配 SVG 榧木紋理與蛤白／墨黑立體棋子非常有「日用木器」靈魂，但手機端三排底欄壓迫呼吸感，且部分控制符號未鎖文字版恐變彩色系統 Emoji。 |
| 🖐️ 介面與流程合理性 | **76** | 中國數子點目與終局分享順手，但主線同步 MCTS 評估會凍住畫面近 1 秒、詰棋猜招逼玩家替對手猜手、P2P 線上鎖死悔棋且觀戰與自動重連存在實作斷裂。 |
| ✂️ 80/20 極簡克制 | **74** | 全頁高達 8 個 `<dialog>`，主頁下方塞 8 顆控件（含低頻的評估強度下拉與換手鍵），選單裡 `#ioDialog` 與 `#shareDialog` 功能嚴重重疊。 |
| 🚀 傳播與分享動機 | **83** | 終局浮現 `#shareResultBtn` 與 PNG 棋盤匯出極具社交誘因，但線上房間內點「掃描當前盤面 QR」會誤吐房號、擺殘局與詰棋分享鍵繞過系統原生分享。 |
| 🏰 差異化與護城河 | **82** | 純 JS 秒開、零模型下載、單檔離線、D4 對稱與經嚴格校準的 L1–L6 MCTS+RAVE 護城河扎實，但未在介面清楚傳達與 KataGo 特級大師版的定位分工。 |

---

## 2. 七問直擊

### Q1. 賣點是什麼？（誰在什麼情境下最受益？）
- **核心賣點**：一款**「秒開免下載模型、離線單檔可用、規則精確且支援免伺服器 P2P 觀戰」**的 9×9 圍棋隨身棋盤（相對於需載入神經網路權重的 `go-9x9-master`）。
- **最受益對象與情境**：
  1. 通勤／斷網環境下想 3 分鐘下完一盤 9 路快棋的入門到業餘初級棋友（L1–L6 階梯分級）。
  2. 棋友面對面或遠端教學時，想用手機掃 QR 立刻同盤對弈、觀戰（最多 8 人）或傳送殘局 SGF 的情境。
- **模糊之處**：打開畫面時，使用者只看到標準 9×9 棋盤與大量按鈕，完全看不出「純 JS 輕量秒開＋離線單檔」為何存在，高段棋友可能嫌 L6 棋力不夠強卻不知有 `go-9x9-master`，新手又被一排專業按鈕嚇退。

### Q2. 功能有達到宣稱嗎？（功能核實與漏洞稽查）
逐項比對 `README.md`、`docs/HANDOFF.md`、`pvp.js` 與 `app.js` 實作，抓出 **6 處實作落差或邊界漏洞**：

1. **P2P「自動重連（guest auto-reconnect）」為半成品幽靈程式碼**：`pvp.js` 頂端註解宣稱支援 `guest auto-reconnect`，並宣告了 `guestReconnectTimer`、`guestReconnectAttempts`（`pvp.js:128-129`）並在 `close()` 清理，但**整支檔案從未啟動過任何重連排程**，一旦 WebRTC 斷線只會觸發 `disconnected` 通知而不會自動重連。
2. **P2P 觀戰者看不到「已終局」狀態與勝負**：`app.js:1141-1151` 處理 `spectate_init` 與 `sync` 封包時，只處理了 `msg.status === 'scoring'` 的死子掩碼，**完全漏接 `msg.status === 'finished'`（`winner`、`winReason`、`finalizeScore`）**。對局一旦點目結束或認輸（`resign`），觀戰者或重同步端仍卡在 `playing`／`scoring` 畫面，看不到勝負結果與領地。
3. **P2P 線上雙人「悔棋」被硬鎖停用**：`app.js:909` 直接設 `el.undoBtn.disabled = isOnline || ...`，未實作與棋類憲法相符的雙方同意制 `undo_req`/`undo_resp`（`docs/KNOWLEDGE.md` 亦承認此衝突）。
4. **評估模式（`#evalBtn`）同步阻塞主執行緒**：`refreshEval()`（`app.js:445-451`）直接在 UI 主執行緒同步執行 `AI.evaluateMoves`（`deep` 設 450ms、`ultra` 設 950ms）。開啟 `#evalBtn` 並選擇 `Maximum` 後，**每落一子畫面就會同步凍住近 1 秒**，期間無進度回饋、也無法點擊其他控件。
5. **擺殘局模式（`#setupBar`）未防呆「零氣死子」**：`app.js:753-757` 允許在殘局編輯任意擺放完全被對方包圍、零氣的棋子，按下 `#setupStartBtn` 直接以 `E.createState` 開局，導致棋盤上殘留違反圍棋規則的「幽靈無氣死子」。
6. **詰棋「猜下一手（`#studyGuessBtn`）」單步邏輯反直覺**：`app.js:763-774` 在玩家猜對己方關鍵一手後，只前進 1 步（`stepStudy(studyIndex + 1)`）便停在對手回合。以 `tsumego-make-two-eyes`（`['B8', 'A8', 'B9']`）為例，玩家猜對黑棋 `B8` 後竟要「替白棋猜出 `A8`」，才能繼續解黑棋第 3 手 `B9`，體驗嚴重斷裂；且答錯僅在底下顯示文字 `studyGuessWrong`，棋盤交點無錯誤閃爍或微震回饋。

> 規則核心驗證肯定：`engine.js` 的提子、打劫、Positional Superko、中國數子 Tromp-Taylor 計分與雙向 SGF/文字編解碼實作嚴謹完整，與 `AUDIT_REPORT.md` 一致，無假控件問題。

### Q3. 操作方式、任務流程與介面配置合理且最佳化了嗎？
- **手機首屏（`390×844`）垂直空間嚴重超載**：在 `@media (max-width: 440px)` 下，`.topbar` 折成 2 列，下方接 `.status-bar` ＋ `.move-log` ＋ 棋盤 ＋ **3 排共 8 顆控件的 `#playBar`**。在實際手機瀏覽器（扣除網址列僅剩 ~690px 高度）裡，底部的 `#newGameQuickBtn`（新局）與 `#menuBtn`（模式）極易被推到首屏外緣，破壞單手拇指立即開新局／切模式的流暢度。
- **兩個高重疊彈窗打架，任務路徑分岔**：
  - 使用者打開「☰ 模式（`#modesDialog`）」想匯出棋譜或分享，會看到兩個幾乎同義的選項：「保存／載入 SGF 與棋譜（`#ioModeBtn`）」和「分享與棋譜（`#notationModeBtn`）」。
  - 點後者實際上只是關閉選單去模擬點擊右上角 `#quickShareBtn`（`app.js:1544`）；而且「複製 SGF」同時出現在 `#ioCopySgfBtn` 和 `#copyNotationBtn` 兩處，但「匯出 PNG 棋盤」只在分享彈窗、「下載 `.sgf`」只在 I/O 彈窗，動線混亂。
- **分享入口行為不統一且線上房間會誤吐房號**：
  - `#setupShareBtn` 與 `#studyShareBtn` 按下去直接彈出 `#qrDialog`，跳過 R053 原生系統分享／複製連結；
  - 更糟的是，當處於線上 P2P 對戰（`mode === 'online'`）時，打開 `#shareDialog` 雖然上方已提供專屬 `#shareRoomBox`（「複製房間連結 / QR」），但點擊下方寫著「Scan to open this exact board」的 `#showQrBtn` 卻呼叫預設 `includeRoom: true` 的 `buildShareUrl()`（`app.js:1661`），結果產出的是 `?room=XXXX` 房間邀請碼而非當前棋盤局面！
- **缺乏即時回饋與數字等寬保護**：
  - `#statusMeta`（`#12` 或 `E5 · 54% (+1.5)`）與 `#scoringScoreLine` 未設定 `font-variant-numeric: tabular-nums`，評分／勝率跳動時會輕微水平抖動。
  - `#setupTurnBtn` 與 `#setupKomiBtn` 用「點擊循環切換」來改貼目，但外觀與一般標籤無異，沒有循環圖示（如 `↻`）提示可點擊切換。
  - `#playBar` 中的「換手 `#swapBtn`」對一般玩家是極低頻操作，卻與高頻的「悔棋／停著」並排搶佔第一排拇指熱區。

### Q4. KISS 了嗎？最簡了嗎？
- **5 秒直覺度**：打開直接下黑子沒門檻，但畫面上下控件合計過多（1 棋盤被 4 層工具列包夾），初見視覺負擔偏重。
- **違反 80/20 克制之處**：
  1. **`#evalStrengthSelect`（Fast / Deep / Maximum）不該常駐主頁**：這是「設好一次很少改」的引擎品質參數，卻佔掉主頁第二排近 45% 寬度（`.eval-slot.is-pair`），應收進「？」說明或評估設定內。
  2. **`#swapBtn`（換手）屬於冷門研究功能**：開局選黑白已在 `#newGameDialog` 解決，對局中強制換邊應收進 `#modesDialog` 或僅在自由研究／擺殘局時出現，不該常駐手機第一排。
  3. **工程師腔與重複命名**：選單裡出現「Save / load SGF & notation」與「Share & notation」並列，一般入門棋友根本分不清 `SGF`、`Board code`、`Notation` 與 `Share link` 之間要點哪一個。
  4. **雙 Pass 點目後的雙軌退回令人困惑**：`#scoringBanner` 有「繼續對局（`#resumePlayBtn`）」，同時底部 `#undoBtn` 也保持啟用，兩者皆可回到對局但語意差異（不退手 vs 退一手）沒有任何提示。

### Q5. 有更好的做法嗎？（結構升級建議）
1. **整併 `#ioDialog` 與 `#shareDialog` 為「分享與棋譜單一入口」**：上方給 R053 高動機社群分享（「分享連結／分享棋盤圖片／QR 條碼」），下方摺疊進階區（「複製或下載 SGF／文字棋譜」＋「貼上匯入」），`#modesDialog` 移除假分身 `#notationModeBtn`，全站減少 1 個 `<dialog>` 與 1 個重複選單項。
2. **將 `AI.evaluateMoves` 移入 Web Worker（或切片非同步排程）並補載入態**：在獨立 Worker 跑 MCTS 評估（離線單檔時可用 Blob Worker 零外部檔依賴），並在 `#evalBtn` 與 `#statusMeta` 顯示微動畫「計算中…」，徹底消滅 450–950ms 畫面凍結。
3. **重整 `#playBar` 為兩排 80/20 黄金配置**：把 `#evalStrengthSelect` 收進「？」或評估長按／設定、把 `#swapBtn` 收進「模式」選單。底部主列立刻簡化成**第一排：悔棋｜前進｜停著｜評估（4 顆等寬大鍵）**、**第二排：新局｜模式（2 顆大鍵）**，手機端直接省下整整一排高度（約 52px），棋盤與底部操作全數穩穩落在單手首屏內！

---

## 3. 六大評審犀利點評

- **🎨 美學與視覺總監**：和紙暖色系與 SVG 榧木漸層、碁石立體陰影做得像工藝品，但 Windows／部分 Android 裝置上 `⏭`（停著）與 `⏮ ▶ ▶|` 沒加 `\uFE0E` 強制文字渲染，極易破功變成藍色方塊 Emoji；且手機端棋盤上下被三層條狀元件夾擊，把原本呼吸感吃掉一半。
- **🖐️ 互動／流程與介面合理性審查員**：`evalStrengthSelect` 設成 `Maximum` 後每下一手畫面凍 1 秒卻零提示，會讓手機用戶以為當機狂點棋盤；詰棋「猜下一手」猜對黑棋卻要用戶自己幫白棋猜下一手，是致命的教學流程斷裂。
- **✂️ 80/20 減法極簡師**：8 個 `<dialog>` 太多了！`#modesDialog` 裡的 `#notationModeBtn` 竟然只是幫你按一下右上角的分享鈕，而「複製 SGF」同時躺進兩個彈窗裡——請立刻把 `#shareDialog` 與 `#ioDialog` 合併，並把 `evalStrengthSelect` 與 `swapBtn` 踢出主頁黃金熱區。
- **🚀 病毒傳播與分享顧問**：終局冒出的 `#shareResultBtn` 和純淨 PNG 棋盤輸出打在點上，但請立刻修掉線上模式按 `#showQrBtn` 吐出 `?room=` 卻標榜「掃描此盤面」的烏龍，並讓擺殘局與詰棋的分享鍵統一先走 `navigator.share` 雙軌（別一按就丟一顆冷冰冰的 QR）。
- **😈 魔鬼代言人**：`pvp.js` 註解吹牛說有 `guest auto-reconnect` 還留了 `guestReconnectTimer` 空變數、P2P 線上悔棋直接鎖死、觀戰者連對局結束（`finished`）都收不到同步、擺殘局還能擺出零氣幽靈死子——這些全是測試只測 happy path 留下的暗傷。
- **🎯 領域／目標族群專家**：9×9 圍棋非常適合新手入門與午休快棋，但 `estimateDeadStones` 僅用 48 次純隨機 playout 在邊界雙活或複雜眼位常誤判死活；若能在點目時明確告知「輕點棋群切換死活」並補足詰棋自動應手，新手留存會翻倍。

> **評審觀點衝突標註**：**✂️ 極簡師**主張把 `#evalBtn` 甚至 `#moveLog` 也收摺以換取極致空白，但 **🎯 領域專家**反對在棋盤頁拔掉走步條與一鍵評估，主張「保留高頻走步條與一鍵評估按鈕，僅移走下拉強度選單與冷門換手鍵」才是圍棋族群的最佳折衷。

---

## 4. 🏆 Top 3 最該改的高槓桿升級建議

1. **【高爽度 × 低成本】精簡 `#playBar` 並鎖定純文字符號（解決手機首屏擁擠與破圖）**
   - **位置**：`index.html` `#playBar`（`#swapBtn`、`#evalStrengthSelect`、`#passBtn`）與 `#studyBar` 控制符號
   - **改法**：將 `#evalStrengthSelect`（Fast/Deep/Maximum）移入 `#helpDialog` 或評估設定區，將 `#swapBtn` 移入 `#modesDialog`；底部 `#playBar` 縮減為兩列（列 1：`#undoBtn`、`#redoBtn`、`#passBtn`、`#evalBtn`；列 2：`#newGameQuickBtn`、`#menuBtn`）。同時把 `⏭`、`⏮`、`◀`、`▶`、`▶|` 補上 `\uFE0E` 或改為單色 inline `<svg>`（與右上角 `#quickShareBtn` 一致），並為 `#statusMeta` 與 `#scoringScoreLine` 加上 `font-variant-numeric: tabular-nums`。
   - **爽度提升**：手機直向立即釋放 ~52px 黃金垂直高度，所有操作穩進單手首屏；徹底消滅瀏覽器把停著／播放鍵渲染成藍色卡通 Emoji 的風險。

2. **【修真痛點 × 中低成本】補齊 P2P 觀戰終局同步、移除假重連死碼、修分享 QR 邏輯與合併匯出彈窗**
   - **位置**：`app.js:1141-1151`（`spectate_init`/`sync`）、`app.js:1580,1615,1661`（分享入口）、`pvp.js:128-129`、`index.html` `#modesDialog` / `#ioDialog` / `#shareDialog`
   - **改法**：
     - 在 `spectate_init` / `sync` 補處理 `msg.status === 'finished'`（同步 `winner`、`winReason` 與 `finalizeScore`），讓觀戰者能正常看到勝負與領地；
     - 要嘛實作 `guestReconnectTimer` 斷線指數退避重連，要嘛先移除假宣稱與空變數，並排入 P2P `undo_req`/`undo_resp` 雙方同意悔棋；
     - 修正 `#showQrBtn` 固定傳 `buildShareUrl({ includeRoom: false })`，`#setupShareBtn` 與 `#studyShareBtn` 改呼叫 `shareLink` 或開啟整合後的分享彈窗；
     - 把 `#ioDialog` 合併進 `#shareDialog` 下方折疊區，刪除 `#modesDialog` 內多餘的 `#notationModeBtn`。

3. **【教學與手感倍增】修復詰棋「猜下一手」自動應手，並讓評估／擺盤有防呆與非同步回饋**
   - **位置**：`app.js:763-774`（`studyGuessMode`）、`app.js:445-451`（`refreshEval`）、`app.js:1572-1578`（`setupStartBtn`）
   - **改法**：
     - 詰棋 `studyGuessMode` 答對一步後，若 `studyIndex < studyMoves.length` 且為解題分支，**延遲 280ms 自動走對手的應手**並提示輪回玩家續猜；答錯時在該交點顯示紅色脈衝圓框（`500ms` 淡出）。
     - `setupStartBtn` 開局前掃描棋盤，若存在 0 氣棋群則拒絕開局並以 Toast 提醒「有棋子無氣，請先移除或補氣」，且 `#setupTurnBtn` / `#setupKomiBtn` 文案加上 `↻` 提示可循環切換。
     - 將 `refreshEval` 改為 `setTimeout` 分批／Blob Web Worker 非同步執行並顯示「評估計算中…」，避免 `Maximum` 強度凍住 UI。

---

## 5. 💎 最值得保留、千萬別改壞的原亮點

1. **極致靜謐的「日用木器」視覺與自含 SVG 棋盤（`style.css` + `app.js:500-630`）**：暖米色紙面、低彩度松石綠強調色、SVG 內建榧木斜向漸層與水紋、黑子／白子立體高光與柔化接觸陰影，加上嚴謹的 WCAG AA 對比度調校（座標 `#4a361a` 6.43:1），質感直接達商用精品水準。
2. **「鐵壁級」的圍棋核心與校準紀律（`engine.js` + `ai.js` + `AUDIT_REPORT.md`）**：純 JS 做到單劫＋Positional Superko、D4 八對稱變換、雙 Pass 後點選棋群切換死活與 Tromp-Taylor 面積計分、雙向 SGF／座標／短碼網址解析，且經過 60,291 手差分測試與 12 隻突變測試 100% 擊殺驗證，L1–L6 單調階梯校準極穩。
3. **極度講究的工程邊界衛生（`app.js` + `site.js` + `docs/KNOWLEDGE.md`）**：版號化 `go-9x9.prefs` JSON 儲存配損毀自動降級、全域不干擾的錯誤逃生橫幅（且遵守離線正規規範改用 `history.go(0)`）、`navigator.share` 優先與乾淨網址防洩房號意識、以及零外部 CDN 的真正單檔離線體驗。

---

## 6. 📋 給開發窗口的討論起手式（精準改版指令）

> 我們剛完成 `go-9x9`（`v002`）深度評審，引擎與視覺工藝分數極高，但在**「80/20 首屏空間、選單整合與幾個真實實作落差」**上有明顯高槓桿優化空間。請依序評估並排程以下四項調整：
> 1. **主頁減法與符號防破圖**：將 `#evalStrengthSelect` 移進設定／說明彈窗、將 `#swapBtn` 收進 `#modesDialog`，讓手機端 `#playBar` 縮為兩排（4+2 鍵）；並把 `⏭`/`⏮`/`◀`/`▶`/`▶|` 換成單色 inline SVG 或補 `\uFE0E`，同時為 `#statusMeta`、`#scoringScoreLine` 補 `tabular-nums`。
> 2. **合併重複彈窗與修分享烏龍**：將 `#ioDialog` 的匯出下載與貼上匯入整合進 `#shareDialog`（可收合進階區），刪除 `#modesDialog` 內重疊的 `#notationModeBtn`；修正 `#showQrBtn` 傳 `includeRoom: false` 以免線上模式誤吐房號，並讓 `#setupShareBtn` 與 `#studyShareBtn` 支援 R053 原生分享。
> 3. **補齊 P2P 半成品與狀態同步**：在 `spectate_init`／`sync` 補處理 `finished` 勝負狀態同步；決議要補寫 `pvp.js` 內的 `guestReconnectTimer` 自動重連或先移除註解／空變數，並補齊憲法要求的 P2P 雙方同意悔棋（`undo_req`/`undo_resp`）。
> 4. **體驗拋光三件套**：詰棋 `#studyGuessBtn` 答對己方手後自動延遲走對方應手並增加答錯點閃爍；`#setupStartBtn` 補零氣死子防呆檢查且 `#setupTurnBtn`/`#setupKomiBtn` 加 `↻` 提示；`refreshEval()` 改用 Blob Web Worker 或非同步排程加上「評估中」狀態，消滅 `Maximum` 強度下凍住畫面近 1 秒的問題。
> 動手前請先確認：`sync-ui.mjs` 同步至 `go-9x9-master` 的相容性（`refreshEval`、`triggerAI`、`renderAll` 介面鉤子維持不變）。
