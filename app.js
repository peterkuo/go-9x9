'use strict';

(() => {
  const E = GoEngine;
  const AI = GoAI;
  const Classics = GoClassics;
  const P2P = GoP2P;

  const LANG_KEY = 'go-9x9.language';
  const LEVEL_KEY = 'go-9x9.level';
  const KOMI_KEY = 'go-9x9.komi';
  const EVAL_STRENGTH_KEY = 'go-9x9.evalStrength';
  const PREFS_KEY = 'go-9x9.prefs';
  const PREFS_SCHEMA = 1;

  // DOM Elements
  const $ = id => document.getElementById(id);
  const el = {
    appTitle: $('appTitle'),
    modeBadge: $('modeBadge'),
    version: $('version'),
    levelSelect: $('levelSelect'),
    language: $('language'),
    quickShareBtn: $('quickShareBtn'),
    help: $('help'),
    turnDot: $('turnDot'),
    statusText: $('statusText'),
    capturesInfo: $('capturesInfo'),
    resumeAiBtn: $('resumeAiBtn'),
    backToStudyBtn: $('backToStudyBtn'),
    shareResultBtn: $('shareResultBtn'),
    localAssistSelect: $('localAssistSelect'),
    pvpRulesBtn: $('pvpRulesBtn'),
    statusMeta: $('statusMeta'),
    scoringBanner: $('scoringBanner'),
    scoringHeadline: $('scoringHeadline'),
    scoringScoreLine: $('scoringScoreLine'),
    resumePlayBtn: $('resumePlayBtn'),
    confirmScoreBtn: $('confirmScoreBtn'),
    pvpConsentBanner: $('pvpConsentBanner'),
    pvpConsentText: $('pvpConsentText'),
    pvpAcceptBtn: $('pvpAcceptBtn'),
    pvpDeclineBtn: $('pvpDeclineBtn'),
    moveLog: $('moveLog'),
    boardWrap: $('boardWrap'),
    evalBar: $('evalBar'),
    evalBarFill: $('evalBarFill'),
    boardSvg: $('boardSvg'),
    playBar: $('playBar'),
    undoBtn: $('undoBtn'),
    redoBtn: $('redoBtn'),
    swapBtn: $('swapBtn'),
    passBtn: $('passBtn'),
    evalBtn: $('evalBtn'),
    evalStrengthSelect: $('evalStrengthSelect'),
    newGameQuickBtn: $('newGameQuickBtn'),
    menuBtn: $('menuBtn'),
    setupBar: $('setupBar'),
    setupBrushBlack: $('setupBrushBlack'),
    setupBrushWhite: $('setupBrushWhite'),
    setupBrushEmpty: $('setupBrushEmpty'),
    setupTurnBtn: $('setupTurnBtn'),
    setupKomiBtn: $('setupKomiBtn'),
    setupShareBtn: $('setupShareBtn'),
    setupClearBtn: $('setupClearBtn'),
    setupCancelBtn: $('setupCancelBtn'),
    setupStartBtn: $('setupStartBtn'),
    studyBar: $('studyBar'),
    studyTitle: $('studyTitle'),
    studyNote: $('studyNote'),
    studyMoves: $('studyMoves'),
    studyFirstBtn: $('studyFirstBtn'),
    studyPrevBtn: $('studyPrevBtn'),
    studyPlayBtn: $('studyPlayBtn'),
    studyPlayLabel: $('studyPlayLabel'),
    studyNextBtn: $('studyNextBtn'),
    studyEvalBtn: $('studyEvalBtn'),
    studyGuessBtn: $('studyGuessBtn'),
    studyHintBtn: $('studyHintBtn'),
    studyTakeoverBtn: $('studyTakeoverBtn'),
    studyShareBtn: $('studyShareBtn'),
    studyListBtn: $('studyListBtn'),
    studyExitBtn: $('studyExitBtn'),
    studyStatus: $('studyStatus'),
    helpDialog: $('helpDialog'),
    newGameDialog: $('newGameDialog'),
    newGameBtn: $('newGameBtn'),
    newGameSideRow: $('newGameSideRow'),
    optSideBlack: $('optSideBlack'),
    optSideWhite: $('optSideWhite'),
    modesDialog: $('modesDialog'),
    soloAiBtn: $('soloAiBtn'),
    pvpModeBtn: $('pvpModeBtn'),
    studyLibraryBtn: $('studyLibraryBtn'),
    endgameBtn: $('endgameBtn'),
    ioModeBtn: $('ioModeBtn'),
    resignMenuBtn: $('resignMenuBtn'),
    studyDialog: $('studyDialog'),
    studySearch: $('studySearch'),
    studyCats: $('studyCats'),
    studyList: $('studyList'),
    sgfIoDetails: $('sgfIoDetails'),
    ioCopySgfBtn: $('ioCopySgfBtn'),
    ioCopyMovesBtn: $('ioCopyMovesBtn'),
    ioDownloadSgfBtn: $('ioDownloadSgfBtn'),
    ioDownloadTxtBtn: $('ioDownloadTxtBtn'),
    ioImportInput: $('ioImportInput'),
    ioImportBtn: $('ioImportBtn'),
    shareDialog: $('shareDialog'),
    shareRoomBox: $('shareRoomBox'),
    shareRoomLinkBtn: $('shareRoomLinkBtn'),
    shareRoomQrBtn: $('shareRoomQrBtn'),
    shareRoomDesc: $('shareRoomDesc'),
    nativeShareBtn: $('nativeShareBtn'),
    shareBoardBtn: $('shareBoardBtn'),
    showQrBtn: $('showQrBtn'),
    copyShareUrlBtn: $('copyShareUrlBtn'),
    qrDialog: $('qrDialog'),
    qrBox: $('qrBox'),
    qrCaption: $('qrCaption'),
    pvpDialog: $('pvpDialog'),
    pvpLobbyView: $('pvpLobbyView'),
    pvpActiveView: $('pvpActiveView'),
    pvpTabCreate: $('pvpTabCreate'),
    pvpTabJoin: $('pvpTabJoin'),
    pvpTabLocal: $('pvpTabLocal'),
    pvpPaneCreate: $('pvpPaneCreate'),
    pvpPaneJoin: $('pvpPaneJoin'),
    pvpPaneLocal: $('pvpPaneLocal'),
    pvpKomiSelect: $('pvpKomiSelect'),
    pvpAssistSelect: $('pvpAssistSelect'),
    pvpCreateBtn: $('pvpCreateBtn'),
    pvpCodeInput: $('pvpCodeInput'),
    pvpJoinBtn: $('pvpJoinBtn'),
    pvpLocalKomiSelect: $('pvpLocalKomiSelect'),
    pvpLocalAssistSelect: $('pvpLocalAssistSelect'),
    pvpStartLocalBtn: $('pvpStartLocalBtn'),
    pvpCodeDisplay: $('pvpCodeDisplay'),
    pvpQrBox: $('pvpQrBox'),
    pvpModalStatus: $('pvpModalStatus'),
    pvpMidAssistRow: $('pvpMidAssistRow'),
    pvpMidAssistSelect: $('pvpMidAssistSelect'),
    pvpCopyBtn: $('pvpCopyBtn'),
    pvpLeaveBtn: $('pvpLeaveBtn'),
    pvpErrorText: $('pvpErrorText'),
    appToast: $('appToast'),
    errorBanner: $('errorBanner'),
    errorBannerText: $('errorBannerText'),
    errorReloadBtn: $('errorReloadBtn'),
    errorResetBtn: $('errorResetBtn'),
    errorDismissBtn: $('errorDismissBtn')
  };

  // App State
  let langPref = 'auto';
  let lang = 'en';
  let aiLevel = 2;
  let defaultKomi = E.DEFAULT_KOMI;
  let evalStrength = 'deep';
  let humanColor = E.BLACK;
  let mode = 'ai'; // 'ai' | 'local' | 'online' | 'spectate' | 'study' | 'setup'
  let state = E.createState({ komi: defaultKomi });
  let hoverIdx = -1;
  let evalOn = false;
  let evalPausedByGuess = false;
  let evalResults = [];
  let evalComputing = false;
  let evalCancelFn = null;
  let aiThinking = false;
  let aiTimer = null;
  let bgTheme = 'warm';
  let bgCustom = '#f4f1e8';

  // R163 eye-care background presets & WCAG luminance derivation
  const BG_PRESETS = {
    warm: { bg: '#f4f1e8', surface: '#fbf9f3', surface2: '#ece7da', ink: '#2c2a26', muted: '#59554d', line: '#dad4c5', accent: '#38574a', accentInk: '#f7f5ee', danger: '#9f352b', dark: false },
    parchment: { bg: '#dfd9cb', surface: '#e8e2d5', surface2: '#d5cebe', ink: '#27231e', muted: '#524b41', line: '#c4bba8', accent: '#355245', accentInk: '#ffffff', danger: '#9b2c23', dark: false },
    sage: { bg: '#d3dfd4', surface: '#dfe9e0', surface2: '#c8d6c9', ink: '#1e2820', muted: '#465448', line: '#b4c6b6', accent: '#2c5540', accentInk: '#ffffff', danger: '#9b2c23', dark: false },
    slate: { bg: '#d4dce3', surface: '#e0e7ed', surface2: '#c8d2dc', ink: '#1d252d', muted: '#47535f', line: '#b2beca', accent: '#2b4f6e', accentInk: '#ffffff', danger: '#9b2c23', dark: false },
    walnut: { bg: '#231f1b', surface: '#2e2923', surface2: '#3a332b', ink: '#f3ece0', muted: '#c2b6a3', line: '#4d443a', accent: '#7da68d', accentInk: '#141c17', danger: '#e06c62', dark: true },
    charcoal: { bg: '#161918', surface: '#202523', surface2: '#2a312e', ink: '#eef1ed', muted: '#b1bbb5', line: '#3b4440', accent: '#7bb396', accentInk: '#111814', danger: '#e06c62', dark: true }
  };
  function hexToRgb(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ''));
    if (!m) return null;
    const n = parseInt(m[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgbToHex(r, g, b) {
    const c = v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
    return '#' + c(r) + c(g) + c(b);
  }
  function relLum([r, g, b]) {
    const f = c => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  }
  function deriveCustomPalette(hex) {
    const rgb = hexToRgb(hex) || [244, 241, 232];
    const dark = relLum(rgb) < 0.32;
    const sh = d => rgbToHex(rgb[0] + d, rgb[1] + d, rgb[2] + d);
    return {
      bg: rgbToHex(...rgb),
      surface: sh(dark ? 14 : 11),
      surface2: sh(dark ? 26 : -14),
      ink: dark ? '#f2f0eb' : '#1f1d1a',
      muted: dark ? '#c2beb5' : '#4a4640',
      line: sh(dark ? 44 : -32),
      accent: dark ? '#7cb396' : '#2f5242',
      accentInk: dark ? '#101814' : '#ffffff',
      danger: dark ? '#e06c62' : '#9f352b',
      dark
    };
  }
  function applyBgTheme(key, customHex) {
    const p = key === 'custom' ? deriveCustomPalette(customHex) : (BG_PRESETS[key] || BG_PRESETS.warm);
    const rs = document.documentElement.style;
    rs.setProperty('--bg', p.bg);
    rs.setProperty('--surface', p.surface);
    rs.setProperty('--surface-2', p.surface2);
    rs.setProperty('--btn', p.surface);
    rs.setProperty('--btn-active', p.surface2);
    rs.setProperty('--ink', p.ink);
    rs.setProperty('--muted', p.muted);
    rs.setProperty('--line', p.line);
    rs.setProperty('--border', p.line);
    rs.setProperty('--accent', p.accent);
    rs.setProperty('--accent-ink', p.accentInk);
    rs.setProperty('--danger', p.danger);
    rs.setProperty('--banner-bg', p.dark ? '#23342c' : '#edf3ef');
    rs.setProperty('--banner-border', p.dark ? '#3f5f4f' : '#b5c9be');
    document.body.dataset.bgDark = p.dark ? '1' : '0';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', p.bg);
    for (const sw of document.querySelectorAll('.bg-swatch')) {
      sw.setAttribute('aria-checked', sw.dataset.bgTheme === key ? 'true' : 'false');
    }
    const picker = $('bgColorPicker');
    if (picker) picker.value = key === 'custom' && /^#[0-9a-f]{6}$/i.test(customHex || '') ? customHex : p.bg;
  }

  // Setup mode state
  let setupBrush = E.BLACK;
  let setupBackupState = null;
  let setupClearArmed = false;
  let setupClearTimer = null;

  // Destructive action confirm state (R099)
  let resignConfirmArmed = false;
  let resignConfirmTimer = null;

  // Study mode state
  let studyItem = null;
  let studyMoves = [];
  let studyIndex = 0;
  let studyPlayTimer = null;
  let studyReplyTimer = null;
  let studyWrongIdx = -1;
  let studyWrongTimer = null;
  let studyGuessMode = false;
  let studyHintStage = 0;
  let studyGuessPureHits = 0;
  let studyGuessTotal = 0;
  let studyGuessHints = 0;
  let studyStepAttempted = false;
  let studyStepWrong = false;
  let studyStepHinted = false;
  let studyReturnSnapshot = null;
  let studyCategory = 'all';

  // Two-player & P2P state
  let assistRule = 'off'; // 'off' | 'both' | 'black' | 'white'
  let pvpSession = null;
  let pvpMyColor = E.BLACK;
  let pvpRoomCode = '';
  let pvpSpectatorCount = 0;
  let pendingConsent = null; // { kind: 'assist', rule } | { kind: 'undo', ply }
  let pendingUndoRequest = false;
  let scoreRev = 0;
  let myScoreAgreed = false;
  let peerScoreAgreed = false;

  // Storage helpers (strictly getItem/setItem/removeItem for archive storage isolation)
  function safeGet(k, fb) {
    try {
      const v = localStorage.getItem(k);
      return v === null ? fb : v;
    } catch { return fb; }
  }
  function safeSet(k, v) {
    try { localStorage.setItem(k, String(v)); } catch {}
  }
  function safeRemove(k) {
    try { localStorage.removeItem(k); } catch {}
  }

  function loadPrefs() {
    const defaults = {
      schemaVersion: PREFS_SCHEMA,
      lang: 'auto',
      level: 2,
      komi: E.DEFAULT_KOMI,
      evalStrength: 'deep',
      bgTheme: 'warm',
      bgCustom: '#f4f1e8'
    };
    const validBg = new Set(['warm', 'parchment', 'sage', 'slate', 'walnut', 'charcoal', 'custom']);
    const raw = safeGet(PREFS_KEY, null);
    if (raw !== null) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed) && parsed.schemaVersion === PREFS_SCHEMA) {
          const lv = Number(parsed.level);
          const km = Number(parsed.komi);
          return {
            schemaVersion: PREFS_SCHEMA,
            lang: typeof parsed.lang === 'string' && (parsed.lang === 'auto' || messages[parsed.lang]) ? parsed.lang : 'auto',
            level: Number.isFinite(lv) ? Math.max(1, Math.min(6, Math.round(lv))) : defaults.level,
            komi: E.KOMI_OPTIONS.includes(km) ? km : defaults.komi,
            evalStrength: ['fast', 'deep', 'ultra'].includes(parsed.evalStrength) ? parsed.evalStrength : defaults.evalStrength,
            bgTheme: validBg.has(parsed.bgTheme) ? parsed.bgTheme : 'warm',
            bgCustom: typeof parsed.bgCustom === 'string' && /^#[0-9a-f]{6}$/i.test(parsed.bgCustom) ? parsed.bgCustom : '#f4f1e8'
          };
        }
        return defaults;
      } catch {
        return defaults;
      }
    }
    const legacyLang = safeGet(LANG_KEY, 'auto');
    const legacyLv = Number(safeGet(LEVEL_KEY, '2'));
    const legacyKomiRaw = safeGet(KOMI_KEY, '');
    const legacyKomi = legacyKomiRaw === '' ? E.DEFAULT_KOMI : Number(legacyKomiRaw);
    const legacyEval = safeGet(EVAL_STRENGTH_KEY, 'deep');
    return {
      schemaVersion: PREFS_SCHEMA,
      lang: typeof legacyLang === 'string' && (legacyLang === 'auto' || messages[legacyLang]) ? legacyLang : 'auto',
      level: Number.isFinite(legacyLv) ? Math.max(1, Math.min(6, Math.round(legacyLv))) : defaults.level,
      komi: E.KOMI_OPTIONS.includes(legacyKomi) ? legacyKomi : defaults.komi,
      evalStrength: ['fast', 'deep', 'ultra'].includes(legacyEval) ? legacyEval : defaults.evalStrength
    };
  }

  function savePrefs() {
    safeSet(PREFS_KEY, JSON.stringify({
      schemaVersion: PREFS_SCHEMA,
      lang: langPref,
      level: aiLevel,
      komi: defaultKomi,
      evalStrength,
      bgTheme,
      bgCustom
    }));
  }

  function clearPrefs() {
    safeRemove(PREFS_KEY);
    safeRemove(LANG_KEY);
    safeRemove(LEVEL_KEY);
    safeRemove(KOMI_KEY);
    safeRemove(EVAL_STRENGTH_KEY);
  }

  // Global error escape hatch (non-intrusive; never breaks normal gameplay)
  let errorShown = false;
  function showErrorBanner() {
    if (!el.errorBanner || errorShown) return;
    errorShown = true;
    el.errorBanner.hidden = false;
  }
  window.addEventListener('error', ev => {
    const msg = String(ev?.message || '');
    if (msg.includes('ResizeObserver loop')) return;
    showErrorBanner();
  });
  window.addEventListener('unhandledrejection', () => {
    showErrorBanner();
  });

  // Translation helper
  function t(key, vars) {
    const dict = messages[lang] || messages.en;
    let s = dict[key] || (messages.en && messages.en[key]) || '';
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        s = s.replaceAll('{' + k + '}', String(v));
      }
    }
    return s;
  }

  // Toast near trigger element (top-layer popover="manual", ~1.8s fade-out, zero layout shift)
  let toastFadeTimer = null;
  let toastHideTimer = null;
  function showToast(text, anchorEl) {
    const box = el.appToast;
    if (!box) return;
    if (toastFadeTimer) { clearTimeout(toastFadeTimer); toastFadeTimer = null; }
    if (toastHideTimer) { clearTimeout(toastHideTimer); toastHideTimer = null; }
    box.textContent = text;
    try {
      if (box.matches(':popover-open')) box.hidePopover();
      box.showPopover();
    } catch {
      box.style.display = 'block';
    }
    // Position near anchor or bottom-center
    const rect = anchorEl && anchorEl.getBoundingClientRect ? anchorEl.getBoundingClientRect() : null;
    const bw = box.offsetWidth || 200;
    const bh = box.offsetHeight || 38;
    let left = (window.innerWidth - bw) / 2;
    let top = window.innerHeight - bh - 24;
    if (rect && rect.width > 0) {
      left = Math.max(12, Math.min(window.innerWidth - bw - 12, rect.left + rect.width / 2 - bw / 2));
      top = rect.top > bh + 16 ? rect.top - bh - 8 : rect.bottom + 8;
      top = Math.max(12, Math.min(window.innerHeight - bh - 12, top));
    }
    box.style.position = 'fixed';
    box.style.left = Math.round(left) + 'px';
    box.style.top = Math.round(top) + 'px';
    box.classList.add('is-open');
    toastFadeTimer = setTimeout(() => {
      box.classList.remove('is-open');
      toastFadeTimer = null;
    }, 1540);
    toastHideTimer = setTimeout(() => {
      try { box.hidePopover(); } catch { box.style.display = 'none'; }
      toastHideTimer = null;
    }, 1820);
  }

  function copyText(text, anchorEl) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(t('copied'), anchorEl),
        () => fallbackCopy(text, anchorEl)
      );
    } else {
      fallbackCopy(text, anchorEl);
    }
  }

  function fallbackCopy(text, anchorEl) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch {}
    ta.remove();
    showToast(ok ? t('copied') : t('copyFailed'), anchorEl);
  }

  function downloadFile(filename, content, mime, anchorEl) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', filename);
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(t('downloaded'), anchorEl);
  }

  // Render QR <svg> directly via QrEncode(url, 'svg', ...)
  function renderQrInto(container, url) {
    container.replaceChildren();
    try {
      const svgText = QrEncode(url, 'svg', { ecc: 'medium', border: 2 });
      const parser = new DOMParser();
      const doc = parser.parseFromString(svgText, 'image/svg+xml');
      const svgEl = doc.documentElement;
      if (svgEl && svgEl.tagName.toLowerCase() === 'svg') {
        container.appendChild(document.importNode(svgEl, true));
      }
    } catch {
      container.textContent = url;
    }
  }

  function buildShareUrl(opts) {
    const includeRoom = !opts || opts.includeRoom !== false;
    const base = location.protocol === 'file:'
      ? 'https://peterkuo.github.io/go-9x9/'
      : (location.origin + location.pathname);
    const u = new URL(base);
    if (includeRoom && mode === 'online' && pvpRoomCode) {
      u.searchParams.set('room', pvpRoomCode);
      return u.toString();
    }
    let hasInit = false;
    for (let i = 0; i < E.CELLS; i++) if (state.initialBoard[i] !== E.EMPTY) { hasInit = true; break; }
    if (hasInit || state.initialTurn !== E.BLACK) {
      const initSt = E.createState({ board: state.initialBoard, turn: state.initialTurn, komi: state.komi });
      u.searchParams.set('pos', E.encodePosition(initSt));
    } else if (state.komi !== E.DEFAULT_KOMI) {
      u.searchParams.set('k', String(state.komi));
    }
    if (state.history.length > 0) {
      u.searchParams.set('m', state.history.map(m => E.formatCoord(m.idx)).join('.'));
    }
    return u.toString();
  }

  // R053 share helper: navigator.share first, fallback to copying clean URL with 1.8s toast
  function shareLink(anchorEl, opts) {
    const url = buildShareUrl({ includeRoom: Boolean(opts && opts.includeRoom) });
    const title = t('appTitle');
    const text = (opts && opts.text) || '';
    if (typeof navigator.share === 'function') {
      const payload = text ? { title, text, url } : { title, url };
      navigator.share(payload).catch(err => {
        if (err && err.name === 'AbortError') return;
        copyText(url, anchorEl);
      });
    } else {
      copyText(url, anchorEl);
    }
  }

  // Evaluation eligibility
  function canUseEval() {
    if (mode === 'spectate' || mode === 'setup') return false;
    if (mode === 'study' && studyGuessMode) return false;
    if (mode === 'local' || mode === 'online') {
      if (assistRule === 'off') return false;
      if (assistRule === 'both') return true;
      if (assistRule === 'black') return state.turn === E.BLACK && (mode === 'local' || pvpMyColor === E.BLACK);
      if (assistRule === 'white') return state.turn === E.WHITE && (mode === 'local' || pvpMyColor === E.WHITE);
    }
    return true;
  }

  function evalBudgetMs() {
    return evalStrength === 'ultra' ? 950 : evalStrength === 'deep' ? 450 : 200;
  }

  function cancelEval() {
    if (evalCancelFn) {
      evalCancelFn();
      evalCancelFn = null;
    }
    evalComputing = false;
  }

  // Core AI & Evaluation hooks (kept clean for go-9x9-master sync-ui.mjs patching)
  function refreshEval() {
    cancelEval();
    evalResults = [];
    if (evalOn && state.status === 'playing' && !aiThinking && canUseEval()) {
      const snapState = state;
      const snapPly = state.history.length;
      evalComputing = true;
      if (typeof AI.evaluateMovesAsync === 'function') {
        evalCancelFn = AI.evaluateMovesAsync(snapState, 5, {
          timeMs: evalBudgetMs(),
          opponentLevel: mode === 'ai' ? aiLevel : 6
        }, res => {
          evalCancelFn = null;
          evalComputing = false;
          if (!evalOn || state !== snapState || state.history.length !== snapPly || state.status !== 'playing' || aiThinking || !canUseEval()) return;
          evalResults = res;
          updateStatus();
          renderBoard();
        });
      } else {
        evalResults = AI.evaluateMoves(state, 5, {
          timeMs: evalBudgetMs(),
          opponentLevel: mode === 'ai' ? aiLevel : 6
        });
        evalComputing = false;
      }
    }
  }

  function renderAll() {
    refreshEval();
    updateStatus();
    if (mode === 'study') renderStudyBar();
    else if (mode === 'setup') updateSetupUI();
    else renderMoveLog();
    renderBoard();
  }

  function cancelAI() {
    if (aiTimer) { clearTimeout(aiTimer); aiTimer = null; }
    aiThinking = false;
  }

  function triggerAI() {
    if (mode !== 'ai' || state.status !== 'playing') return;
    if (state.turn === humanColor) return;
    cancelAI();
    aiThinking = true;
    updateStatus();
    aiTimer = setTimeout(() => {
      aiTimer = null;
      const move = AI.chooseMove(state, aiLevel);
      aiThinking = false;
      if (move) {
        const res = E.applyMoveIdx(state, move.idx);
        if (res.ok && res.scoring) {
          const dead = AI.estimateDeadStones(state);
          E.setDeadStonesMask(state, dead);
        }
      }
      renderAll();
    }, 50);
  }

  // SVG Board Rendering (9x9 Go board with coordinates, star points, stones, last move, Ko, territory, eval badges)
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const PAD = 42;
  const STEP = 47; // 42 + 8*47 + 42 = 460

  function svgEl(tag, attrs, parent) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function renderBoard() {
    const svg = el.boardSvg;
    svg.replaceChildren();

    // Rich tactile kaya wood & slate/clam stone gradients (self-contained SVG defs)
    const defs = svgEl('defs', null, svg);
    const boardGrad = svgEl('linearGradient', { id: 'goBoardGrad', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, defs);
    svgEl('stop', { offset: '0%', 'stop-color': '#e8c78a' }, boardGrad);
    svgEl('stop', { offset: '55%', 'stop-color': '#e0b977' }, boardGrad);
    svgEl('stop', { offset: '100%', 'stop-color': '#d4aa66' }, boardGrad);

    const blackGrad = svgEl('radialGradient', { id: 'goBlackStone', cx: '34%', cy: '30%', r: '68%' }, defs);
    svgEl('stop', { offset: '0%', 'stop-color': '#52514b' }, blackGrad);
    svgEl('stop', { offset: '38%', 'stop-color': '#262623' }, blackGrad);
    svgEl('stop', { offset: '100%', 'stop-color': '#11110f' }, blackGrad);

    const whiteGrad = svgEl('radialGradient', { id: 'goWhiteStone', cx: '34%', cy: '28%', r: '72%' }, defs);
    svgEl('stop', { offset: '0%', 'stop-color': '#ffffff' }, whiteGrad);
    svgEl('stop', { offset: '62%', 'stop-color': '#f5f2e9' }, whiteGrad);
    svgEl('stop', { offset: '100%', 'stop-color': '#d6cfc0' }, whiteGrad);

    const shadowGrad = svgEl('radialGradient', { id: 'goStoneShadow', cx: '50%', cy: '50%', r: '50%' }, defs);
    svgEl('stop', { offset: '0%', 'stop-color': 'rgba(32,22,8,0.34)' }, shadowGrad);
    svgEl('stop', { offset: '75%', 'stop-color': 'rgba(32,22,8,0.18)' }, shadowGrad);
    svgEl('stop', { offset: '100%', 'stop-color': 'rgba(32,22,8,0)' }, shadowGrad);

    svgEl('rect', { x: 0, y: 0, width: 460, height: 460, fill: 'url(#goBoardGrad)' }, svg);

    // Subtle horizontal wood grain streaks
    for (let gIdx = 0; gIdx < 12; gIdx++) {
      const gy = 18 + gIdx * 38;
      svgEl('line', {
        x1: 0, y1: gy, x2: 460, y2: gy + (gIdx % 2 === 0 ? 3 : -2),
        stroke: 'rgba(130, 88, 30, 0.08)', 'stroke-width': 1.5
      }, svg);
    }

    // Board grid
    for (let i = 0; i < E.SIZE; i++) {
      const pos = PAD + i * STEP;
      svgEl('line', { x1: PAD, y1: pos, x2: PAD + 8 * STEP, y2: pos, stroke: '#46341c', 'stroke-width': i === 0 || i === 8 ? 2.1 : 1.2 }, svg);
      svgEl('line', { x1: pos, y1: PAD, x2: pos, y2: PAD + 8 * STEP, stroke: '#46341c', 'stroke-width': i === 0 || i === 8 ? 2.1 : 1.2 }, svg);

      // Coordinates (WCAG AA contrast >= 6.4:1 on kaya board)
      const colTxt = svgEl('text', { x: pos, y: 20, 'text-anchor': 'middle', 'font-size': 12, fill: '#4a361a', 'font-weight': 700 }, svg);
      colTxt.textContent = E.COL_LABELS[i];
      const rowTxt = svgEl('text', { x: 16, y: pos + 4, 'text-anchor': 'middle', 'font-size': 12, fill: '#4a361a', 'font-weight': 700 }, svg);
      rowTxt.textContent = String(E.SIZE - i);
    }

    // 9x9 Star points (Hoshi): C3, G3, C7, G7, E5
    for (const [sr, sc] of [[2, 2], [2, 6], [6, 2], [6, 6], [4, 4]]) {
      svgEl('circle', { cx: PAD + sc * STEP, cy: PAD + sr * STEP, r: 4, fill: '#46341c' }, svg);
    }

    // Territory preview squares during scoring or finished-by-score
    if ((state.status === 'scoring' || (state.status === 'finished' && state.winReason === 'score')) && state.scoreDetail && state.scoreDetail.territoryMap) {
      const tm = state.scoreDetail.territoryMap;
      for (let i = 0; i < E.CELLS; i++) {
        if (tm[i] === E.EMPTY) continue;
        const r = Math.floor(i / E.SIZE);
        const c = i % E.SIZE;
        const x = PAD + c * STEP;
        const y = PAD + r * STEP;
        svgEl('rect', {
          x: x - 6, y: y - 6, width: 12, height: 12, rx: 2,
          fill: tm[i] === E.BLACK ? '#1a1a18' : '#fcfbf7',
          stroke: '#5d4726', 'stroke-width': 1.2, opacity: 0.85
        }, svg);
      }
    }

    // Ko forbidden point marker
    if (state.status === 'playing' && state.koPoint >= 0) {
      const kr = Math.floor(state.koPoint / E.SIZE);
      const kc = state.koPoint % E.SIZE;
      const kx = PAD + kc * STEP;
      const ky = PAD + kr * STEP;
      svgEl('rect', {
        x: kx - 7, y: ky - 7, width: 14, height: 14,
        fill: 'none', stroke: '#9f352b', 'stroke-width': 2
      }, svg);
    }

    // Stones
    for (let i = 0; i < E.CELLS; i++) {
      const v = state.board[i];
      if (v === E.EMPTY) continue;
      const r = Math.floor(i / E.SIZE);
      const c = i % E.SIZE;
      const cx = PAD + c * STEP;
      const cy = PAD + r * STEP;
      const isDead = (state.status === 'scoring' || state.status === 'finished') && state.deadStones[i] === 1;

      const g = svgEl('g', isDead ? { opacity: 0.42 } : null, svg);
      // Soft radial contact shadow
      svgEl('circle', { cx: cx + 1.8, cy: cy + 2.6, r: 22.2, fill: 'url(#goStoneShadow)' }, g);
      svgEl('circle', {
        cx, cy, r: 20.6,
        fill: v === E.BLACK ? 'url(#goBlackStone)' : 'url(#goWhiteStone)',
        stroke: v === E.BLACK ? '#0e0e0c' : '#a39a87',
        'stroke-width': 1.1
      }, g);

      if (isDead) {
        svgEl('line', { x1: cx - 8, y1: cy - 8, x2: cx + 8, y2: cy + 8, stroke: '#b52b20', 'stroke-width': 3 }, g);
        svgEl('line', { x1: cx + 8, y1: cy - 8, x2: cx - 8, y2: cy + 8, stroke: '#b52b20', 'stroke-width': 3 }, g);
      }
    }

    // Last move marker
    if (state.lastMove && !state.lastMove.pass && state.lastMove.idx >= 0) {
      const lr = state.lastMove.r;
      const lc = state.lastMove.c;
      const v = state.board[state.lastMove.idx];
      if (v !== E.EMPTY) {
        svgEl('circle', {
          cx: PAD + lc * STEP, cy: PAD + lr * STEP, r: 6.5,
          fill: 'none', stroke: v === E.BLACK ? '#f7f5ee' : '#2c2a26', 'stroke-width': 2.2
        }, svg);
      }
    }

    // Hover preview stone
    if (hoverIdx >= 0 && state.board[hoverIdx] === E.EMPTY && (mode === 'setup' || state.status === 'playing')) {
      const hr = Math.floor(hoverIdx / E.SIZE);
      const hc = hoverIdx % E.SIZE;
      const previewColor = mode === 'setup' ? setupBrush : state.turn;
      if (previewColor === E.BLACK || previewColor === E.WHITE) {
        const illegal = mode !== 'setup' && E.getIllegalReason(state, hoverIdx);
        if (!illegal) {
          svgEl('circle', {
            cx: PAD + hc * STEP, cy: PAD + hr * STEP, r: 19,
            fill: previewColor === E.BLACK ? 'rgba(25,25,23,0.38)' : 'rgba(252,251,247,0.68)',
            stroke: previewColor === E.BLACK ? 'rgba(0,0,0,0.45)' : 'rgba(110,105,95,0.6)',
            'stroke-width': 1.2,
            'pointer-events': 'none'
          }, svg);
        }
      }
    }

    // Evaluate overlay badges
    if (evalOn && canUseEval() && evalResults.length > 0 && state.status === 'playing') {
      for (let i = 0; i < evalResults.length; i++) {
        const ev = evalResults[i];
        if (ev.pass || ev.idx < 0) continue;
        const cx = PAD + ev.c * STEP;
        const cy = PAD + ev.r * STEP;
        const isBest = i === 0;
        svgEl('circle', {
          cx, cy, r: isBest ? 17 : 14.5,
          fill: isBest ? 'rgba(56,87,74,0.92)' : 'rgba(56,87,74,0.66)',
          stroke: '#f7f5ee', 'stroke-width': isBest ? 2 : 1.2,
          'pointer-events': 'none'
        }, svg);
        const pct = Math.round(ev.winRate * 100) + '%';
        const txt = svgEl('text', {
          x: cx, y: cy + 4, 'text-anchor': 'middle',
          'font-size': isBest ? 10.5 : 9.5, 'font-weight': 700, fill: '#f7f5ee',
          'pointer-events': 'none'
        }, svg);
        txt.textContent = pct;
      }
    }

    // Study Guess Mode two-stage hint overlay
    if (mode === 'study' && studyGuessMode && studyHintStage > 0 && studyIndex < studyMoves.length) {
      const expectedIdx = studyMoves[studyIndex];
      if (expectedIdx >= 0) {
        const tr = Math.floor(expectedIdx / E.SIZE);
        const tc = expectedIdx % E.SIZE;
        if (studyHintStage === 1) {
          const zr = Math.floor(tr / 3);
          const zc = Math.floor(tc / 3);
          const rx = PAD + zc * 3 * STEP - STEP * 0.45;
          const ry = PAD + zr * 3 * STEP - STEP * 0.45;
          const rw = 2 * STEP + STEP * 0.9;
          svgEl('rect', {
            x: rx, y: ry, width: rw, height: rw, rx: 10,
            fill: 'rgba(56, 87, 74, 0.14)',
            stroke: '#38574a', 'stroke-width': 2.4,
            'stroke-dasharray': '6 4',
            'pointer-events': 'none'
          }, svg);
        } else if (studyHintStage >= 2) {
          const hx = PAD + tc * STEP;
          const hy = PAD + tr * STEP;
          svgEl('circle', {
            cx: hx, cy: hy, r: 18.5,
            fill: 'rgba(212, 160, 23, 0.22)',
            stroke: '#b07a10', 'stroke-width': 3,
            'pointer-events': 'none'
          }, svg);
          svgEl('circle', {
            cx: hx, cy: hy, r: 4.5,
            fill: '#b07a10',
            'pointer-events': 'none'
          }, svg);
        }
      }
    }

    // Wrong-guess feedback pulse ring in Study Guess mode
    if (mode === 'study' && studyWrongIdx >= 0) {
      const wr = Math.floor(studyWrongIdx / E.SIZE);
      const wc = studyWrongIdx % E.SIZE;
      svgEl('circle', {
        cx: PAD + wc * STEP, cy: PAD + wr * STEP, r: 19,
        fill: 'rgba(181, 43, 32, 0.16)',
        stroke: '#b52b20', 'stroke-width': 3,
        'pointer-events': 'none'
      }, svg);
    }
  }

  function svgPointToIdx(clientX, clientY) {
    const rect = el.boardSvg.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 460;
    const y = ((clientY - rect.top) / rect.height) * 460;
    const c = Math.round((x - PAD) / STEP);
    const r = Math.round((y - PAD) / STEP);
    if (!E.inBounds(r, c)) return -1;
    const dx = Math.abs(x - (PAD + c * STEP));
    const dy = Math.abs(y - (PAD + r * STEP));
    if (dx > STEP * 0.48 || dy > STEP * 0.48) return -1;
    return r * E.SIZE + c;
  }

  // Board interactions
  function handleBoardClick(idx) {
    if (idx < 0) return;

    if (mode === 'setup') {
      state.board[idx] = setupBrush;
      state.initialBoard[idx] = setupBrush;
      renderBoard();
      return;
    }

    if (mode === 'study') {
      if (!studyGuessMode || !studyItem) return;
      if (studyReplyTimer) return;
      if (studyIndex >= studyMoves.length) return;
      const expected = studyMoves[studyIndex];
      if (idx === expected) {
        clearStudyWrong();
        if (!studyStepAttempted) {
          studyGuessTotal++;
          studyStepAttempted = true;
        }
        if (!studyStepWrong && !studyStepHinted) {
          studyGuessPureHits++;
        }
        resetStudyStepState();
        stepStudy(studyIndex + 1);
        if (studyIndex >= studyMoves.length) {
          el.studyStatus.textContent = formatGuessStatus(t('studyGuessDone'));
        } else {
          el.studyStatus.textContent = formatGuessStatus(t('studyGuessRight'));
          // Auto-play opponent's response after 280ms so player only guesses their own moves
          studyReplyTimer = setTimeout(() => {
            studyReplyTimer = null;
            if (mode !== 'study' || !studyGuessMode || studyIndex >= studyMoves.length) return;
            stepStudy(studyIndex + 1);
            el.studyStatus.textContent = formatGuessStatus(studyIndex >= studyMoves.length ? t('studyGuessDone') : t('studyGuessReply'));
          }, 280);
          el.studyHintBtn.disabled = true;
        }
      } else {
        if (!studyStepAttempted) {
          studyGuessTotal++;
          studyStepAttempted = true;
        }
        studyStepWrong = true;
        el.studyStatus.textContent = formatGuessStatus(t('studyGuessWrong'));
        studyWrongIdx = idx;
        if (studyWrongTimer) clearTimeout(studyWrongTimer);
        renderBoard();
        studyWrongTimer = setTimeout(() => {
          studyWrongTimer = null;
          studyWrongIdx = -1;
          if (mode === 'study') renderBoard();
        }, 500);
      }
      return;
    }

    if (mode === 'spectate') return;

    // Scoring phase: tap any stone to toggle dead/alive group
    if (state.status === 'scoring') {
      if (state.board[idx] === E.EMPTY) return;
      const res = E.toggleDeadGroup(state, idx);
      if (res.ok) {
        if (mode === 'online' && pvpSession) {
          scoreRev++;
          myScoreAgreed = false;
          peerScoreAgreed = false;
          pvpSession.send({ type: 'score_dead', rev: scoreRev, mask: Array.from(state.deadStones) });
          broadcastSpectatorState();
        }
        renderAll();
      }
      return;
    }

    if (state.status !== 'playing' || aiThinking) return;
    if (mode === 'ai' && state.turn !== humanColor) return;
    if (mode === 'online' && state.turn !== pvpMyColor) return;

    const illegal = E.getIllegalReason(state, idx);
    if (illegal) {
      const msgKey = illegal === 'ko' ? 'illegalKo' : illegal === 'superko' ? 'illegalSuperko' : illegal === 'suicide' ? 'illegalSuicide' : null;
      if (msgKey) showToast(t(msgKey), el.boardWrap);
      return;
    }

    const plyBefore = state.history.length;
    const colorBefore = state.turn;
    const res = E.applyMoveIdx(state, idx);
    if (!res.ok) return;

    if (mode === 'online' && pvpSession) {
      pvpSession.send({ type: 'move', ply: plyBefore, color: colorBefore, idx, pass: false });
      broadcastSpectatorState();
    }

    renderAll();
    if (mode === 'ai' && state.status === 'playing' && state.turn !== humanColor) {
      triggerAI();
    }
  }

  function handlePass() {
    if (mode === 'spectate' || mode === 'setup' || mode === 'study') return;
    if (state.status !== 'playing' || aiThinking) return;
    if (mode === 'ai' && state.turn !== humanColor) return;
    if (mode === 'online' && state.turn !== pvpMyColor) return;

    const plyBefore = state.history.length;
    const colorBefore = state.turn;
    const res = E.applyMoveIdx(state, E.PASS);
    if (!res.ok) return;

    if (res.scoring) {
      const dead = AI.estimateDeadStones(state);
      E.setDeadStonesMask(state, dead);
      scoreRev++;
      myScoreAgreed = false;
      peerScoreAgreed = false;
    }

    if (mode === 'online' && pvpSession) {
      pvpSession.send({ type: 'move', ply: plyBefore, color: colorBefore, idx: E.PASS, pass: true });
      if (res.scoring) {
        pvpSession.send({ type: 'score_dead', rev: scoreRev, mask: Array.from(state.deadStones) });
      }
      broadcastSpectatorState();
    }

    renderAll();
    if (mode === 'ai' && state.status === 'playing' && state.turn !== humanColor) {
      triggerAI();
    }
  }

  // Status & Move Log rendering
  function updateStatus() {
    const modeKey = mode === 'ai' ? 'modeAi' : mode === 'local' ? 'modeLocal' : mode === 'online' ? 'modeOnline' : mode === 'spectate' ? 'modeSpectate' : mode === 'study' ? 'modeStudy' : 'modeSetup';
    el.modeBadge.textContent = t(modeKey);
    el.levelSelect.hidden = mode !== 'ai';
    el.localAssistSelect.hidden = mode !== 'local';
    el.pvpRulesBtn.hidden = mode !== 'online';
    el.backToStudyBtn.hidden = !studyReturnSnapshot || mode === 'study';

    el.playBar.hidden = mode === 'setup' || mode === 'study';
    el.setupBar.hidden = mode !== 'setup';
    el.studyBar.hidden = mode !== 'study';
    el.moveLog.hidden = mode === 'setup' || mode === 'study';

    // Captures + Komi display
    el.capturesInfo.textContent = `● ${state.captures[E.BLACK]} · ○ ${state.captures[E.WHITE]} · K${state.komi}`;

    // Turn indicator & status text
    el.turnDot.className = 'stone-dot ' + (state.turn === E.BLACK ? 'black' : 'white');
    if (aiThinking) {
      el.statusText.textContent = t('aiThinking');
    } else if (state.status === 'scoring') {
      el.statusText.textContent = t('scoringPrompt');
    } else if (state.status === 'finished') {
      if (state.winReason === 'score' && state.scoreDetail) {
        const d = state.scoreDetail.diff;
        el.statusText.textContent = d > 0 ? t('blackWinsScore', { diff: d }) : d < 0 ? t('whiteWinsScore', { diff: -d }) : t('drawGame');
      } else if (state.winReason === 'timeout') {
        el.statusText.textContent = state.winner === E.BLACK ? t('blackWinsTimeout') : t('whiteWinsTimeout');
      } else {
        el.statusText.textContent = state.winner === E.BLACK ? t('blackWinsResign') : t('whiteWinsResign');
      }
    } else if (state.lastMove && state.lastMove.pass) {
      const side = state.lastMove.color === E.BLACK ? t('black') : t('white');
      const next = state.turn === E.BLACK ? t('blackTurn') : t('whiteTurn');
      el.statusText.textContent = `${t('passedStatus', { side })} · ${next}`;
    } else if (mode === 'online') {
      el.statusText.textContent = state.turn === pvpMyColor ? t('pvpYourTurn') : t('pvpOppTurn');
    } else {
      el.statusText.textContent = state.turn === E.BLACK ? t('blackTurn') : t('whiteTurn');
    }

    // Eval summary in statusMeta & slim #evalBar
    if (evalOn && canUseEval() && evalResults.length > 0 && state.status === 'playing' && !(mode === 'study' && studyGuessMode)) {
      const blackWr = state.turn === E.BLACK ? evalResults[0].winRate : (1 - evalResults[0].winRate);
      if (el.evalBar && el.evalBarFill) {
        el.evalBar.hidden = false;
        el.evalBarFill.style.width = Math.max(2, Math.min(98, Math.round(blackWr * 100))) + '%';
      }
    } else if (el.evalBar) {
      el.evalBar.hidden = true;
    }

    if (evalOn && canUseEval() && evalComputing && state.status === 'playing') {
      el.statusMeta.textContent = t('evalComputing');
    } else if (evalOn && canUseEval() && evalResults.length > 0 && state.status === 'playing') {
      const best = evalResults[0];
      const pct = Math.round(best.winRate * 100);
      const lead = best.scoreDiff >= 0 ? `+${best.scoreDiff}` : String(best.scoreDiff);
      el.statusMeta.textContent = `${E.formatCoord(best.idx)} · ${pct}% (${lead})`;
    } else if (mode === 'online' && pvpSpectatorCount > 0) {
      el.statusMeta.textContent = t('pvpSpectators', { n: pvpSpectatorCount });
    } else if (mode === 'study' && studyItem) {
      el.statusMeta.textContent = t('studyMoveProgress', { cur: studyIndex, total: studyMoves.length });
    } else {
      el.statusMeta.textContent = state.history.length === 0 ? t('moveZero') : t('moveCount', { n: state.history.length });
    }

    // Scoring banner
    el.scoringBanner.hidden = mode === 'study' || state.status !== 'scoring';
    if (state.status === 'scoring' && state.scoreDetail) {
      const sd = state.scoreDetail;
      const leader = sd.diff > 0 ? `B+${sd.diff}` : sd.diff < 0 ? `W+${-sd.diff}` : '0';
      el.scoringScoreLine.textContent = `● ${sd.blackScore} (${sd.blackStones}+${sd.blackTerritory})  vs  ○ ${sd.whiteScore} (${sd.whiteStones}+${sd.whiteTerritory}+${sd.komi})  →  ${leader}`;
      if (mode === 'online') {
        if (myScoreAgreed && !peerScoreAgreed) el.scoringHeadline.textContent = t('scoringWaitingPeer');
        else if (peerScoreAgreed && !myScoreAgreed) el.scoringHeadline.textContent = t('scoringPeerAgreed');
        else el.scoringHeadline.textContent = t('scoringPrompt');
      } else {
        el.scoringHeadline.textContent = t('scoringPrompt');
      }
      el.confirmScoreBtn.disabled = mode === 'spectate' || (mode === 'online' && myScoreAgreed);
      el.resumePlayBtn.disabled = mode === 'spectate';
    }

    // Resume AI button (when user jumped back in history or swapped so it's AI's turn)
    el.resumeAiBtn.hidden = !(mode === 'ai' && state.status === 'playing' && !aiThinking && state.turn !== humanColor);
    // R053 high-motivation result share pill (visible only when a game finishes)
    el.shareResultBtn.hidden = state.status !== 'finished';

    // Action bar buttons state
    const isOnline = mode === 'online' || mode === 'spectate';
    const canOnlineUndo = mode === 'online' && pvpSession && pvpSession.isOpen() && !pendingUndoRequest && state.history.length > 0;
    el.undoBtn.disabled = mode === 'spectate' || aiThinking || (mode === 'online' ? !canOnlineUndo : state.history.length === 0);
    el.redoBtn.disabled = isOnline || aiThinking || state.redoStack.length === 0;
    el.swapBtn.disabled = isOnline || aiThinking || state.status !== 'playing';
    el.passBtn.disabled = mode === 'spectate' || aiThinking || state.status !== 'playing' || (mode === 'ai' && state.turn !== humanColor) || (mode === 'online' && state.turn !== pvpMyColor);
    el.evalBtn.disabled = !canUseEval() || state.status !== 'playing';
    el.evalBtn.setAttribute('aria-pressed', String(evalOn && canUseEval()));
    el.evalBtn.classList.toggle('is-computing', evalOn && canUseEval() && evalComputing);
    el.studyEvalBtn.disabled = mode === 'study' && studyGuessMode;
    el.studyEvalBtn.setAttribute('aria-pressed', String(evalOn && canUseEval()));
    el.studyEvalBtn.classList.toggle('is-computing', evalOn && canUseEval() && evalComputing);
    el.studyHintBtn.hidden = !(mode === 'study' && studyGuessMode);
    el.studyHintBtn.disabled = !studyGuessMode || !studyItem || studyIndex >= studyMoves.length || Boolean(studyReplyTimer);
  }

  function renderMoveLog() {
    el.moveLog.replaceChildren();
    const startChip = document.createElement('button');
    startChip.type = 'button';
    startChip.className = 'move-chip' + (state.history.length === 0 ? ' active' : '');
    if (state.history.length === 0) startChip.setAttribute('aria-current', 'step');
    startChip.textContent = '0';
    startChip.setAttribute('aria-label', t('moveZero'));
    startChip.title = t('moveZero');
    startChip.onclick = () => {
      if (mode === 'online' || mode === 'spectate') return;
      cancelAI();
      E.jumpToPly(state, 0);
      renderAll();
    };
    el.moveLog.appendChild(startChip);

    const curLen = state.history.length;
    for (let i = 0; i < curLen; i++) {
      const m = state.history[i];
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'move-chip' + (i === curLen - 1 ? ' active' : '');
      if (i === curLen - 1) chip.setAttribute('aria-current', 'step');
      const capStr = m.captured && m.captured.length ? `×${m.captured.length}` : '';
      const coord = E.formatCoord(m.idx);
      chip.textContent = `${i + 1}.${m.color === E.BLACK ? '●' : '○'}${coord}${capStr}`;
      const label = t('moveChipLabel', { n: i + 1, side: m.color === E.BLACK ? t('black') : t('white'), coord });
      chip.setAttribute('aria-label', label);
      chip.title = label;
      chip.onclick = () => {
        if (mode === 'online' || mode === 'spectate') return;
        cancelAI();
        E.jumpToPly(state, i + 1);
        renderAll();
      };
      el.moveLog.appendChild(chip);
    }

    // Future moves in redoStack (shown dimmed so user can click forward)
    for (let j = state.redoStack.length - 1; j >= 0; j--) {
      const m = state.redoStack[j];
      const ply = curLen + (state.redoStack.length - j);
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'move-chip future';
      const coord = E.formatCoord(m.idx);
      chip.textContent = `${ply}.${m.color === E.BLACK ? '●' : '○'}${coord}`;
      const label = t('moveChipLabel', { n: ply, side: m.color === E.BLACK ? t('black') : t('white'), coord });
      chip.setAttribute('aria-label', label);
      chip.title = label;
      chip.onclick = () => {
        if (mode === 'online' || mode === 'spectate') return;
        cancelAI();
        E.jumpToPly(state, ply);
        renderAll();
      };
      el.moveLog.appendChild(chip);
    }
    el.moveLog.scrollLeft = el.moveLog.scrollWidth;
  }

  // Setup Mode (Endgame / Tsumego editor)
  function enterSetupMode() {
    cancelAI();
    stopStudyAutoPlay();
    exitStudyGuessMode(true);
    setupBackupState = E.cloneState(state);
    mode = 'setup';
    state = E.createState({ board: state.board, turn: state.turn, komi: state.komi });
    setupBrush = E.BLACK;
    updateSetupUI();
    renderAll();
  }

  function resetSetupClearConfirm() {
    setupClearArmed = false;
    if (setupClearTimer) { clearTimeout(setupClearTimer); setupClearTimer = null; }
    el.setupClearBtn.textContent = t('setupClear');
    el.setupClearBtn.classList.remove('danger-btn');
  }

  function updateSetupUI() {
    el.setupBrushBlack.setAttribute('aria-pressed', String(setupBrush === E.BLACK));
    el.setupBrushWhite.setAttribute('aria-pressed', String(setupBrush === E.WHITE));
    el.setupBrushEmpty.setAttribute('aria-pressed', String(setupBrush === E.EMPTY));
    el.setupTurnBtn.textContent = (state.turn === E.BLACK ? `● ${t('blackTurn')}` : `○ ${t('whiteTurn')}`) + ' ↻';
    el.setupKomiBtn.textContent = `${t('komiLabel')} ${state.komi} ↻`;
    if (!setupClearArmed) el.setupClearBtn.textContent = t('setupClear');
  }

  function clearStudyWrong() {
    studyWrongIdx = -1;
    if (studyWrongTimer) { clearTimeout(studyWrongTimer); studyWrongTimer = null; }
  }

  function resetStudyStepState() {
    studyHintStage = 0;
    studyStepAttempted = false;
    studyStepWrong = false;
    studyStepHinted = false;
  }

  function resetStudyGuessSession() {
    resetStudyStepState();
    studyGuessPureHits = 0;
    studyGuessTotal = 0;
    studyGuessHints = 0;
  }

  function exitStudyGuessMode(restoreEval = true) {
    if (studyReplyTimer) { clearTimeout(studyReplyTimer); studyReplyTimer = null; }
    clearStudyWrong();
    studyGuessMode = false;
    resetStudyGuessSession();
    if (restoreEval && evalPausedByGuess) {
      evalOn = true;
      evalPausedByGuess = false;
    } else if (!restoreEval) {
      evalPausedByGuess = false;
    }
    if (el.studyGuessBtn) el.studyGuessBtn.setAttribute('aria-pressed', 'false');
    if (el.studyStatus) el.studyStatus.textContent = '';
  }

  function zoneRangeLabel(zr, zc) {
    const c0 = E.COL_LABELS[zc * 3];
    const c1 = E.COL_LABELS[zc * 3 + 2];
    const rLow = E.SIZE - (zr * 3 + 2);
    const rHigh = E.SIZE - zr * 3;
    return `${c0}${rLow}–${c1}${rHigh}`;
  }

  function formatGuessStatus(baseMsg) {
    if (studyGuessTotal === 0 && studyGuessHints === 0) return baseMsg || '';
    const pct = studyGuessTotal > 0 ? Math.round((studyGuessPureHits / studyGuessTotal) * 100) : 0;
    const stats = t('studyGuessStats', {
      hits: studyGuessPureHits,
      total: studyGuessTotal,
      pct,
      hints: studyGuessHints
    });
    return baseMsg ? `${baseMsg} · ${stats}` : stats;
  }

  // Study Mode (Classics & Tsumego)
  function stopStudyAutoPlay() {
    if (studyPlayTimer) { clearInterval(studyPlayTimer); studyPlayTimer = null; }
    if (studyReplyTimer) { clearTimeout(studyReplyTimer); studyReplyTimer = null; }
    clearStudyWrong();
    el.studyPlayBtn.setAttribute('aria-pressed', 'false');
    el.studyPlayLabel.textContent = t('studyPlay');
  }

  function openStudyLibrary() {
    renderStudyList();
    el.studyDialog.showModal();
  }

  function renderStudyList() {
    const cats = [
      ['all', t('catAll')],
      ['classic', t('catClassic')],
      ['opening', t('catOpening')],
      ['tsumego', t('catTsumego')],
      ['tesuji', t('catTesuji')]
    ];
    el.studyCats.replaceChildren();
    for (const [key, label] of cats) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pill-btn';
      btn.setAttribute('aria-pressed', String(studyCategory === key));
      btn.textContent = label;
      btn.onclick = () => { studyCategory = key; renderStudyList(); };
      el.studyCats.appendChild(btn);
    }

    const q = (el.studySearch.value || '').trim().toLowerCase();
    el.studyList.replaceChildren();
    for (const item of Classics.ITEMS) {
      if (studyCategory !== 'all' && item.category !== studyCategory) continue;
      const title = item.title[lang] || item.title.en;
      const note = item.note[lang] || item.note.en;
      if (q && !title.toLowerCase().includes(q) && !note.toLowerCase().includes(q)) continue;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'menu-item';
      const st = document.createElement('strong');
      st.textContent = title;
      const sp = document.createElement('span');
      sp.textContent = note;
      btn.append(st, sp);
      btn.onclick = () => {
        el.studyDialog.close();
        loadStudyItem(item);
      };
      el.studyList.appendChild(btn);
    }
  }

  function loadStudyItem(item) {
    cancelAI();
    stopStudyAutoPlay();
    exitStudyGuessMode(true);
    leavePvpQuietly();
    studyItem = item;
    studyMoves = item.moves.map(c => E.parseCoord(c));
    studyIndex = 0;
    studyReturnSnapshot = null;
    mode = 'study';
    state = Classics.buildInitialState(item, E);
    el.studyStatus.textContent = '';
    el.studyGuessBtn.setAttribute('aria-pressed', 'false');
    renderAll();
  }

  function stepStudy(target) {
    if (!studyItem) return;
    resetStudyStepState();
    const clamped = Math.max(0, Math.min(studyMoves.length, target));
    state = Classics.buildInitialState(studyItem, E);
    for (let i = 0; i < clamped; i++) {
      E.applyMoveIdx(state, studyMoves[i]);
    }
    studyIndex = clamped;
    renderAll();
  }

  function renderStudyBar() {
    if (!studyItem) return;
    el.studyTitle.textContent = studyItem.title[lang] || studyItem.title.en;
    const note = studyItem.note[lang] || studyItem.note.en;
    el.studyNote.textContent = studyGuessMode && studyIndex < studyMoves.length ? '' : note;
    el.studyNote.hidden = !note;

    el.studyMoves.replaceChildren();
    const startBtn = document.createElement('button');
    startBtn.type = 'button';
    startBtn.className = 'move-chip' + (studyIndex === 0 ? ' active' : '');
    startBtn.textContent = t('studyStartChip');
    startBtn.setAttribute('aria-label', t('moveZero'));
    startBtn.title = t('moveZero');
    startBtn.onclick = () => { stopStudyAutoPlay(); stepStudy(0); };
    el.studyMoves.appendChild(startBtn);

    const firstTurn = (studyItem.setup && studyItem.setup.turn === E.WHITE) ? E.WHITE : E.BLACK;
    for (let i = 0; i < studyMoves.length; i++) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'move-chip' + (studyIndex === i + 1 ? ' active' : '');
      const coord = studyGuessMode && i >= studyIndex ? '?' : E.formatCoord(studyMoves[i]);
      const mvColor = i % 2 === 0 ? firstTurn : E.opponent(firstTurn);
      chip.textContent = `${i + 1}.${coord}`;
      const label = t('moveChipLabel', { n: i + 1, side: mvColor === E.BLACK ? t('black') : t('white'), coord });
      chip.setAttribute('aria-label', label);
      chip.title = label;
      chip.onclick = () => { stopStudyAutoPlay(); stepStudy(i + 1); };
      el.studyMoves.appendChild(chip);
    }
    el.studyFirstBtn.disabled = studyIndex === 0;
    el.studyPrevBtn.disabled = studyIndex === 0;
    el.studyNextBtn.disabled = studyIndex >= studyMoves.length;
  }

  // P2P Room Logic
  function leavePvpQuietly() {
    if (pvpSession) {
      pvpSession.close();
      pvpSession = null;
    }
    pvpRoomCode = '';
    pvpSpectatorCount = 0;
    pendingConsent = null;
    pendingUndoRequest = false;
    el.pvpConsentBanner.hidden = true;
  }

  function broadcastSpectatorState() {
    if (mode !== 'online' || !pvpSession || pvpSession.role !== 'host') return;
    pvpSession.sendToSpectators({
      type: 'sync',
      pos: E.encodePosition(E.createState({ board: state.initialBoard, turn: state.initialTurn, komi: state.komi })),
      moves: state.history.map(m => ({ idx: m.idx, pass: m.pass })),
      status: state.status,
      dead: Array.from(state.deadStones),
      winner: state.winner,
      winReason: state.winReason
    });
  }

  function startPvpSession(role, roomCode, komi, initAssist) {
    leavePvpQuietly();
    cancelAI();
    stopStudyAutoPlay();
    exitStudyGuessMode(true);
    pvpRoomCode = roomCode;
    pvpMyColor = role === 'host' ? E.BLACK : E.WHITE;
    assistRule = initAssist || 'off';
    mode = 'online';
    state = E.createState({ komi: komi ?? defaultKomi });
    el.pvpLobbyView.hidden = true;
    el.pvpActiveView.hidden = false;
    el.pvpCodeDisplay.textContent = roomCode;
    el.pvpMidAssistSelect.value = assistRule;
    el.pvpErrorText.hidden = true;
    renderQrInto(el.pvpQrBox, buildShareUrl());
    el.pvpModalStatus.textContent = role === 'host' ? t('pvpWaiting') : t('pvpConnecting');

    pvpSession = P2P.createSession(role, 'go-9x9', roomCode, {
      onStatus(st, detail) {
        if (st === 'waiting') {
          el.pvpModalStatus.textContent = t('pvpWaiting');
        } else if (st === 'connecting') {
          el.pvpModalStatus.textContent = t('pvpConnecting');
        } else if (st === 'connected') {
          el.pvpModalStatus.textContent = t('pvpConnected');
          if (role === 'host') {
            pvpSession.send({ type: 'hello', komi: state.komi, assist: assistRule });
          }
          if (el.pvpDialog.open) el.pvpDialog.close();
          showToast(t('pvpConnected'));
          renderAll();
        } else if (st === 'reconnecting') {
          el.pvpModalStatus.textContent = t('pvpReconnecting');
          showToast(t('pvpReconnecting'));
        } else if (st === 'disconnected') {
          const msg = !navigator.onLine ? t('pvpSelfOffline') : t('pvpDisconnected');
          el.pvpModalStatus.textContent = msg;
          showToast(msg);
          renderAll();
        } else if (st === 'error') {
          el.pvpErrorText.textContent = detail === 'room-not-found' ? t('pvpRoomNotFound') : String(detail);
          el.pvpErrorText.hidden = false;
        }
      },
      onSpectatorCount(n) {
        pvpSpectatorCount = n;
        updateStatus();
      },
      onSpectatorJoin(sendFn) {
        sendFn({
          type: 'spectate_init',
          pos: E.encodePosition(E.createState({ board: state.initialBoard, turn: state.initialTurn, komi: state.komi })),
          moves: state.history.map(m => ({ idx: m.idx, pass: m.pass })),
          status: state.status,
          dead: Array.from(state.deadStones),
          winner: state.winner,
          winReason: state.winReason
        });
      },
      onMessage(msg) {
        if (!msg || !msg.type) return;
        if (msg.type === 'hello') {
          state = E.createState({ komi: typeof msg.komi === 'number' ? msg.komi : defaultKomi });
          assistRule = msg.assist || 'off';
          el.pvpMidAssistSelect.value = assistRule;
          renderAll();
        } else if (msg.type === 'spectate_init' || msg.type === 'sync') {
          mode = 'spectate';
          const base = E.decodePosition(msg.pos) || E.createState({ komi: defaultKomi });
          if (Array.isArray(msg.moves)) {
            for (const mv of msg.moves) E.applyMoveIdx(base, mv.pass ? E.PASS : mv.idx);
          }
          if (msg.status === 'scoring' && Array.isArray(msg.dead)) {
            E.setDeadStonesMask(base, msg.dead);
          } else if (msg.status === 'finished') {
            if (msg.winReason === 'score') {
              if (Array.isArray(msg.dead)) E.setDeadStonesMask(base, msg.dead);
              if (base.status !== 'scoring') base.status = 'scoring';
              E.finalizeScore(base);
              if (msg.winner) base.winner = msg.winner;
            } else if (msg.winner === E.BLACK || msg.winner === E.WHITE) {
              E.resign(base, E.opponent(msg.winner), msg.winReason || 'resign');
            }
          }
          state = base;
          if (el.pvpDialog.open) el.pvpDialog.close();
          renderAll();
        } else if (msg.type === 'move') {
          const oppColor = E.opponent(pvpMyColor);
          const v = P2P.validateIncomingMove(E, state, msg, oppColor);
          if (!v.ok) return;
          const res = E.applyMoveIdx(state, v.idx);
          if (res.ok && res.scoring) {
            scoreRev++;
            myScoreAgreed = false;
            peerScoreAgreed = false;
          }
          broadcastSpectatorState();
          renderAll();
        } else if (msg.type === 'score_dead') {
          const v = P2P.validateScoringPacket(E, state, msg);
          if (!v.ok) return;
          scoreRev = msg.rev;
          myScoreAgreed = false;
          peerScoreAgreed = false;
          E.setDeadStonesMask(state, msg.mask);
          broadcastSpectatorState();
          renderAll();
        } else if (msg.type === 'score_agree') {
          const v = P2P.validateScoringPacket(E, state, msg);
          if (!v.ok || msg.rev !== scoreRev) return;
          peerScoreAgreed = true;
          if (myScoreAgreed && peerScoreAgreed) {
            E.finalizeScore(state);
          }
          broadcastSpectatorState();
          renderAll();
        } else if (msg.type === 'score_resume') {
          E.resumeFromScoring(state);
          myScoreAgreed = false;
          peerScoreAgreed = false;
          broadcastSpectatorState();
          renderAll();
        } else if (msg.type === 'resign') {
          E.resign(state, E.opponent(pvpMyColor), 'resign');
          broadcastSpectatorState();
          renderAll();
        } else if (msg.type === 'assist_req') {
          pendingConsent = { kind: 'assist', rule: msg.rule };
          const label = t('assist' + msg.rule[0].toUpperCase() + msg.rule.slice(1));
          el.pvpConsentText.textContent = t('pvpAssistRequest', { rule: label });
          el.pvpConsentBanner.hidden = false;
        } else if (msg.type === 'assist_resp') {
          if (msg.accepted) {
            assistRule = msg.rule;
            el.pvpMidAssistSelect.value = assistRule;
            if (el.pvpDialog.open) el.pvpDialog.close();
            const label = t('assist' + assistRule[0].toUpperCase() + assistRule.slice(1));
            showToast(t('pvpAssistUpdated', { rule: label }));
            renderAll();
          } else {
            el.pvpMidAssistSelect.value = assistRule;
            showToast(t('pvpAssistDeclined'));
          }
        } else if (msg.type === 'undo_req') {
          if (!Number.isInteger(msg.ply) || msg.ply !== state.history.length || state.history.length === 0) return;
          pendingConsent = { kind: 'undo', ply: msg.ply };
          el.pvpConsentText.textContent = t('pvpUndoRequest');
          el.pvpConsentBanner.hidden = false;
        } else if (msg.type === 'undo_resp') {
          pendingUndoRequest = false;
          if (msg.accepted && msg.ply === state.history.length && state.history.length > 0) {
            E.undo(state);
            myScoreAgreed = false;
            peerScoreAgreed = false;
            broadcastSpectatorState();
            showToast(t('pvpUndoAccepted'));
            renderAll();
          } else {
            showToast(t('pvpUndoDeclined'));
            updateStatus();
          }
        }
      }
    });
    renderAll();
  }

  // Export crisp PNG board
  function exportBoardPng(anchorEl) {
    const canvas = document.createElement('canvas');
    canvas.width = 920;
    canvas.height = 920;
    const ctx = canvas.getContext('2d');
    const xml = new XMLSerializer().serializeToString(el.boardSvg);
    const svgBlob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      ctx.fillStyle = '#e1bd7f';
      ctx.fillRect(0, 0, 920, 920);
      ctx.drawImage(img, 0, 0, 920, 920);
      URL.revokeObjectURL(url);
      canvas.toBlob(blob => {
        if (!blob) return;
        const pngUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.setAttribute('href', pngUrl);
        a.setAttribute('download', 'go-9x9-board.png');
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(pngUrl), 1000);
        showToast(t('downloaded'), anchorEl);
      }, 'image/png');
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      showToast(t('copyFailed'), anchorEl);
    };
    img.setAttribute('src', url);
  }

  // Language application
  function applyLanguage() {
    lang = langPref === 'auto'
      ? detectLanguage(navigator.languages, navigator.language)
      : (messages[langPref] ? langPref : 'en');
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('appTitle');

    for (const node of document.querySelectorAll('[data-text]')) {
      const key = node.getAttribute('data-text');
      if (key) node.textContent = t(key);
    }

    // Populate level selector
    el.levelSelect.replaceChildren();
    for (let lv = 1; lv <= 6; lv++) {
      const opt = document.createElement('option');
      opt.value = String(lv);
      opt.textContent = t('level' + lv);
      el.levelSelect.appendChild(opt);
    }
    el.levelSelect.value = String(aiLevel);

    // Populate language selector
    el.language.replaceChildren();
    const autoOpt = document.createElement('option');
    autoOpt.value = 'auto';
    autoOpt.textContent = t('autoLang');
    el.language.appendChild(autoOpt);
    for (const [code, name] of Object.entries(languageNames)) {
      const opt = document.createElement('option');
      opt.value = code;
      opt.textContent = name;
      el.language.appendChild(opt);
    }
    el.language.value = langPref;

    el.studySearch.placeholder = t('studySearchPlaceholder');
    el.quickShareBtn.setAttribute('aria-label', t('share'));
    el.quickShareBtn.title = t('share');
    el.help.setAttribute('aria-label', t('help'));
    el.help.title = t('help');
    el.levelSelect.setAttribute('aria-label', t('modeAi'));
    el.language.setAttribute('aria-label', t('autoLang'));
    el.evalStrengthSelect.setAttribute('aria-label', t('evaluate'));
    el.localAssistSelect.setAttribute('aria-label', t('assistRule'));
    if (el.errorDismissBtn) el.errorDismissBtn.setAttribute('aria-label', t('errorDismiss'));
    for (const btn of document.querySelectorAll('.icon-close:not(#errorDismissBtn)')) {
      btn.setAttribute('aria-label', t('close'));
    }

    // R042: Other apps link in Help dialog footer (created via setAttribute to keep offline.html regex clean)
    const footer = el.helpDialog.querySelector('footer');
    if (footer) {
      let otherLink = $('otherAppsLink');
      if (!otherLink) {
        otherLink = document.createElement('a');
        otherLink.id = 'otherAppsLink';
        otherLink.setAttribute('href', 'https://peterkuo.github.io/webApps/');
        otherLink.setAttribute('target', '_blank');
        otherLink.setAttribute('rel', 'noopener noreferrer');
        footer.appendChild(otherLink);
      }
      otherLink.textContent = t('otherApps');
    }

    renderAll();
  }

  // Wire UI Events
  el.boardSvg.addEventListener('pointermove', ev => {
    const idx = svgPointToIdx(ev.clientX, ev.clientY);
    if (idx !== hoverIdx) {
      hoverIdx = idx;
      renderBoard();
    }
  });
  el.boardSvg.addEventListener('pointerleave', () => {
    if (hoverIdx !== -1) {
      hoverIdx = -1;
      renderBoard();
    }
  });
  el.boardSvg.addEventListener('click', ev => {
    const idx = svgPointToIdx(ev.clientX, ev.clientY);
    handleBoardClick(idx);
  });

  el.levelSelect.addEventListener('change', () => {
    aiLevel = Number(el.levelSelect.value) || 2;
    savePrefs();
    renderAll();
  });

  el.language.addEventListener('change', () => {
    langPref = el.language.value;
    savePrefs();
    applyLanguage();
  });

  el.help.addEventListener('click', () => el.helpDialog.showModal());

  // Unified keyboard shortcuts: ? opens help, Esc closes error banner (dialogs handle Esc natively)
  document.addEventListener('keydown', ev => {
    if (ev.defaultPrevented || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : '';
    const editable = tag === 'input' || tag === 'textarea' || tag === 'select' || (ev.target && ev.target.isContentEditable);
    if (ev.key === 'Escape') {
      if (!document.querySelector('dialog[open]') && el.errorBanner && !el.errorBanner.hidden) {
        el.errorBanner.hidden = true;
      }
      return;
    }
    if (!editable && ev.key === '?' && !document.querySelector('dialog[open]')) {
      ev.preventDefault();
      el.helpDialog.showModal();
    }
  });

  if (el.errorReloadBtn) el.errorReloadBtn.addEventListener('click', () => { if (window.history && typeof window.history.go === 'function') window.history.go(0); });
  if (el.errorResetBtn) el.errorResetBtn.addEventListener('click', () => { clearPrefs(); if (window.history && typeof window.history.go === 'function') window.history.go(0); });
  if (el.errorDismissBtn) el.errorDismissBtn.addEventListener('click', () => { el.errorBanner.hidden = true; });

  function openShareDialog(expandIo) {
    const inOnline = mode === 'online' && pvpRoomCode;
    el.shareRoomBox.hidden = !inOnline;
    if (inOnline) {
      el.shareRoomDesc.textContent = `${t('pvpRoomCode')}: ${pvpRoomCode}`;
    }
    if (el.sgfIoDetails) {
      el.sgfIoDetails.open = Boolean(expandIo);
      if (expandIo) el.ioImportInput.value = '';
    }
    el.shareDialog.showModal();
  }

  el.quickShareBtn.addEventListener('click', () => openShareDialog(false));

  el.undoBtn.addEventListener('click', () => {
    if (mode === 'spectate' || aiThinking) return;
    if (mode === 'online') {
      if (!pvpSession || !pvpSession.isOpen() || pendingUndoRequest || state.history.length === 0) return;
      pendingUndoRequest = true;
      pvpSession.send({ type: 'undo_req', ply: state.history.length });
      showToast(t('pvpUndoWaiting'), el.undoBtn);
      updateStatus();
      return;
    }
    if (mode === 'ai') {
      E.undo(state);
      if (state.turn !== humanColor && state.history.length > 0) E.undo(state);
    } else {
      E.undo(state);
    }
    renderAll();
  });

  el.redoBtn.addEventListener('click', () => {
    if (mode === 'online' || mode === 'spectate' || aiThinking) return;
    E.redo(state);
    if (mode === 'ai' && state.turn !== humanColor && state.redoStack.length > 0) E.redo(state);
    renderAll();
  });

  el.swapBtn.addEventListener('click', () => {
    if (el.modesDialog.open) el.modesDialog.close();
    if (mode === 'online' || mode === 'spectate' || aiThinking) return;
    if (mode === 'ai') {
      humanColor = E.opponent(humanColor);
      renderAll();
      if (state.status === 'playing' && state.turn !== humanColor) triggerAI();
    } else {
      state.turn = E.opponent(state.turn);
      renderAll();
    }
  });

  el.passBtn.addEventListener('click', handlePass);

  el.resumeAiBtn.addEventListener('click', () => {
    if (mode === 'ai' && state.status === 'playing' && state.turn !== humanColor) {
      triggerAI();
    }
  });

  el.backToStudyBtn.addEventListener('click', () => {
    if (!studyReturnSnapshot) return;
    cancelAI();
    exitStudyGuessMode(true);
    studyItem = studyReturnSnapshot.item;
    studyMoves = studyReturnSnapshot.moves;
    studyIndex = studyReturnSnapshot.index;
    studyReturnSnapshot = null;
    mode = 'study';
    stepStudy(studyIndex);
  });

  el.evalBtn.addEventListener('click', () => {
    evalOn = !evalOn;
    renderAll();
  });

  el.evalStrengthSelect.addEventListener('change', () => {
    evalStrength = ['fast', 'deep', 'ultra'].includes(el.evalStrengthSelect.value) ? el.evalStrengthSelect.value : 'deep';
    savePrefs();
    if (evalOn) renderAll();
  });

  el.shareResultBtn.addEventListener('click', () => {
    const summary = el.statusText.textContent ? `${el.statusText.textContent} — ${t('appTitle')}` : t('appTitle');
    shareLink(el.shareResultBtn, { includeRoom: false, text: summary });
  });

  el.localAssistSelect.addEventListener('change', () => {
    assistRule = el.localAssistSelect.value;
    if (!canUseEval()) evalOn = false;
    renderAll();
  });

  // Scoring confirmation buttons
  el.confirmScoreBtn.addEventListener('click', () => {
    if (state.status !== 'scoring') return;
    if (mode === 'online' && pvpSession) {
      myScoreAgreed = true;
      pvpSession.send({ type: 'score_agree', rev: scoreRev });
      if (myScoreAgreed && peerScoreAgreed) E.finalizeScore(state);
      broadcastSpectatorState();
    } else {
      E.finalizeScore(state);
    }
    renderAll();
  });

  el.resumePlayBtn.addEventListener('click', () => {
    if (state.status !== 'scoring') return;
    E.resumeFromScoring(state);
    myScoreAgreed = false;
    peerScoreAgreed = false;
    if (mode === 'online' && pvpSession) {
      pvpSession.send({ type: 'score_resume' });
      broadcastSpectatorState();
    }
    renderAll();
  });

  // New Game dialog
  let selectedNewKomi = defaultKomi;
  let selectedNewSide = E.BLACK;
  el.newGameQuickBtn.addEventListener('click', () => {
    selectedNewKomi = state.komi;
    selectedNewSide = humanColor;
    el.newGameSideRow.hidden = mode !== 'ai';
    for (const b of el.newGameDialog.querySelectorAll('[data-komi]')) {
      b.setAttribute('aria-pressed', String(Number(b.getAttribute('data-komi')) === selectedNewKomi));
    }
    el.optSideBlack.setAttribute('aria-pressed', String(selectedNewSide === E.BLACK));
    el.optSideWhite.setAttribute('aria-pressed', String(selectedNewSide === E.WHITE));
    el.newGameDialog.showModal();
  });

  for (const b of el.newGameDialog.querySelectorAll('[data-komi]')) {
    b.addEventListener('click', () => {
      selectedNewKomi = Number(b.getAttribute('data-komi'));
      for (const x of el.newGameDialog.querySelectorAll('[data-komi]')) {
        x.setAttribute('aria-pressed', String(x === b));
      }
    });
  }
  el.optSideBlack.addEventListener('click', () => {
    selectedNewSide = E.BLACK;
    el.optSideBlack.setAttribute('aria-pressed', 'true');
    el.optSideWhite.setAttribute('aria-pressed', 'false');
  });
  el.optSideWhite.addEventListener('click', () => {
    selectedNewSide = E.WHITE;
    el.optSideBlack.setAttribute('aria-pressed', 'false');
    el.optSideWhite.setAttribute('aria-pressed', 'true');
  });
  el.newGameBtn.addEventListener('click', () => {
    el.newGameDialog.close();
    cancelAI();
    stopStudyAutoPlay();
    exitStudyGuessMode(true);
    leavePvpQuietly();
    defaultKomi = selectedNewKomi;
    savePrefs();
    humanColor = selectedNewSide;
    if (mode === 'online' || mode === 'spectate' || mode === 'study' || mode === 'setup') mode = 'ai';
    studyReturnSnapshot = null;
    state = E.createState({ komi: defaultKomi });
    renderAll();
    if (mode === 'ai' && humanColor === E.WHITE) triggerAI();
  });

  function resetResignConfirm() {
    resignConfirmArmed = false;
    if (resignConfirmTimer) { clearTimeout(resignConfirmTimer); resignConfirmTimer = null; }
    const label = el.resignMenuBtn.querySelector('strong');
    if (label) label.textContent = t('resignBtn');
  }

  // Modes dialog
  el.menuBtn.addEventListener('click', () => {
    resetResignConfirm();
    el.swapBtn.hidden = mode === 'online' || mode === 'spectate' || mode === 'study' || mode === 'setup' || state.status !== 'playing';
    el.resignMenuBtn.hidden = state.status !== 'playing' || mode === 'study' || mode === 'setup' || mode === 'spectate';
    el.modesDialog.showModal();
  });
  el.soloAiBtn.addEventListener('click', () => {
    el.modesDialog.close();
    leavePvpQuietly();
    stopStudyAutoPlay();
    exitStudyGuessMode(true);
    mode = 'ai';
    renderAll();
    if (state.status === 'playing' && state.turn !== humanColor) triggerAI();
  });
  el.pvpModeBtn.addEventListener('click', () => {
    el.modesDialog.close();
    el.pvpLobbyView.hidden = Boolean(pvpSession);
    el.pvpActiveView.hidden = !pvpSession;
    el.pvpDialog.showModal();
  });
  el.studyLibraryBtn.addEventListener('click', () => {
    el.modesDialog.close();
    openStudyLibrary();
  });
  el.endgameBtn.addEventListener('click', () => {
    el.modesDialog.close();
    enterSetupMode();
  });
  el.ioModeBtn.addEventListener('click', () => {
    el.modesDialog.close();
    openShareDialog(true);
  });
  el.resignMenuBtn.addEventListener('click', () => {
    if (state.status !== 'playing') return;
    if (!resignConfirmArmed) {
      resignConfirmArmed = true;
      const label = el.resignMenuBtn.querySelector('strong');
      if (label) label.textContent = t('resignConfirm');
      resignConfirmTimer = setTimeout(resetResignConfirm, 3000);
      return;
    }
    resetResignConfirm();
    el.modesDialog.close();
    const loser = mode === 'ai' ? humanColor : mode === 'online' ? pvpMyColor : state.turn;
    E.resign(state, loser, 'resign');
    if (mode === 'online' && pvpSession) {
      pvpSession.send({ type: 'resign' });
      broadcastSpectatorState();
    }
    renderAll();
  });

  // Setup mode controls
  el.setupBrushBlack.addEventListener('click', () => { setupBrush = E.BLACK; updateSetupUI(); });
  el.setupBrushWhite.addEventListener('click', () => { setupBrush = E.WHITE; updateSetupUI(); });
  el.setupBrushEmpty.addEventListener('click', () => { setupBrush = E.EMPTY; updateSetupUI(); });
  el.setupTurnBtn.addEventListener('click', () => {
    state.turn = E.opponent(state.turn);
    state.initialTurn = state.turn;
    updateSetupUI();
  });
  el.setupKomiBtn.addEventListener('click', () => {
    const idx = E.KOMI_OPTIONS.indexOf(state.komi);
    state.komi = E.KOMI_OPTIONS[(idx + 1) % E.KOMI_OPTIONS.length];
    updateSetupUI();
  });
  el.setupClearBtn.addEventListener('click', () => {
    let hasStone = false;
    for (let i = 0; i < E.CELLS; i++) if (state.board[i] !== E.EMPTY) { hasStone = true; break; }
    if (hasStone && !setupClearArmed) {
      setupClearArmed = true;
      el.setupClearBtn.textContent = t('setupClearConfirm');
      el.setupClearBtn.classList.add('danger-btn');
      setupClearTimer = setTimeout(resetSetupClearConfirm, 3000);
      return;
    }
    resetSetupClearConfirm();
    state.board.fill(E.EMPTY);
    state.initialBoard.fill(E.EMPTY);
    renderBoard();
  });
  el.setupCancelBtn.addEventListener('click', () => {
    resetSetupClearConfirm();
    if (setupBackupState) state = setupBackupState;
    mode = 'ai';
    renderAll();
  });
  el.setupStartBtn.addEventListener('click', () => {
    // Prevent starting with zero-liberty ghost dead stones
    for (let i = 0; i < E.CELLS; i++) {
      if (state.board[i] !== E.EMPTY && E.countLiberties(state.board, i) === 0) {
        showToast(t('setupZeroLiberty'), el.setupStartBtn);
        return;
      }
    }
    resetSetupClearConfirm();
    state = E.createState({ board: state.board, turn: state.turn, komi: state.komi });
    humanColor = state.turn;
    mode = 'ai';
    renderAll();
  });
  el.setupShareBtn.addEventListener('click', () => shareLink(el.setupShareBtn, { includeRoom: false }));

  // Study mode controls
  el.studySearch.addEventListener('input', renderStudyList);
  el.studyFirstBtn.addEventListener('click', () => { stopStudyAutoPlay(); stepStudy(0); });
  el.studyPrevBtn.addEventListener('click', () => { stopStudyAutoPlay(); stepStudy(studyIndex - 1); });
  el.studyNextBtn.addEventListener('click', () => { stopStudyAutoPlay(); stepStudy(studyIndex + 1); });
  el.studyPlayBtn.addEventListener('click', () => {
    if (studyPlayTimer) {
      stopStudyAutoPlay();
    } else {
      el.studyPlayBtn.setAttribute('aria-pressed', 'true');
      el.studyPlayLabel.textContent = t('studyPause');
      studyPlayTimer = setInterval(() => {
        if (studyIndex >= studyMoves.length) { stopStudyAutoPlay(); return; }
        stepStudy(studyIndex + 1);
      }, 900);
    }
  });
  el.studyEvalBtn.addEventListener('click', () => {
    if (mode === 'study' && studyGuessMode) return;
    evalOn = !evalOn;
    renderAll();
  });
  el.studyGuessBtn.addEventListener('click', () => {
    if (!studyGuessMode) {
      stopStudyAutoPlay();
      resetStudyGuessSession();
      studyGuessMode = true;
      if (evalOn) {
        evalPausedByGuess = true;
        evalOn = false;
        cancelEval();
        evalResults = [];
      }
      el.studyGuessBtn.setAttribute('aria-pressed', 'true');
      el.studyStatus.textContent = formatGuessStatus(t('studyGuessReady'));
      renderAll();
    } else {
      exitStudyGuessMode(true);
      renderAll();
    }
  });
  el.studyHintBtn.addEventListener('click', () => {
    if (mode !== 'study' || !studyGuessMode || !studyItem || studyReplyTimer) return;
    if (studyIndex >= studyMoves.length) return;
    const expectedIdx = studyMoves[studyIndex];
    if (!studyStepAttempted) {
      studyGuessTotal++;
      studyStepAttempted = true;
    }
    studyStepHinted = true;
    if (expectedIdx === E.PASS) {
      if (studyHintStage === 0) {
        studyHintStage = 2;
        studyGuessHints++;
      }
      el.studyStatus.textContent = formatGuessStatus(t('studyHintPass'));
      renderBoard();
      return;
    }
    const tr = Math.floor(expectedIdx / E.SIZE);
    const tc = expectedIdx % E.SIZE;
    if (studyHintStage === 0) {
      studyHintStage = 1;
      studyGuessHints++;
      const zr = Math.floor(tr / 3);
      const zc = Math.floor(tc / 3);
      const zoneName = t(`zone_${zr}_${zc}`);
      const range = zoneRangeLabel(zr, zc);
      el.studyStatus.textContent = formatGuessStatus(t('studyHintZone', { zone: zoneName, range }));
      renderBoard();
    } else if (studyHintStage === 1) {
      studyHintStage = 2;
      studyGuessHints++;
      el.studyStatus.textContent = formatGuessStatus(t('studyHintExact', { coord: E.formatCoord(expectedIdx) }));
      renderBoard();
    }
  });
  el.studyTakeoverBtn.addEventListener('click', () => {
    stopStudyAutoPlay();
    exitStudyGuessMode(true);
    studyReturnSnapshot = { item: studyItem, moves: studyMoves.slice(), index: studyIndex };
    humanColor = state.turn;
    mode = 'ai';
    renderAll();
  });
  el.studyShareBtn.addEventListener('click', () => shareLink(el.studyShareBtn, { includeRoom: false }));
  el.studyListBtn.addEventListener('click', openStudyLibrary);
  el.studyExitBtn.addEventListener('click', () => {
    stopStudyAutoPlay();
    exitStudyGuessMode(true);
    studyItem = null;
    mode = 'ai';
    state = E.createState({ komi: defaultKomi });
    renderAll();
  });

  // I/O SGF & Notation Dialog
  el.ioCopySgfBtn.addEventListener('click', () => copyText(E.exportSGF(state, { app: 'TaiOne Go 9x9' }), el.ioCopySgfBtn));
  el.ioCopyMovesBtn.addEventListener('click', () => copyText(E.exportTextNotation(state), el.ioCopyMovesBtn));
  el.ioDownloadSgfBtn.addEventListener('click', () => downloadFile('go-9x9-game.sgf', E.exportSGF(state, { app: 'TaiOne Go 9x9' }), 'application/x-go-sgf;charset=utf-8', el.ioDownloadSgfBtn));
  el.ioDownloadTxtBtn.addEventListener('click', () => downloadFile('go-9x9-notation.txt', E.exportTextNotation(state), 'text/plain;charset=utf-8', el.ioDownloadTxtBtn));
  el.ioImportBtn.addEventListener('click', () => {
    const parsed = E.parseNotation(el.ioImportInput.value);
    if (!parsed.ok) {
      showToast(t('importFail'), el.ioImportBtn);
      return;
    }
    cancelAI();
    stopStudyAutoPlay();
    exitStudyGuessMode(true);
    leavePvpQuietly();
    state = parsed.state;
    mode = 'ai';
    humanColor = state.turn;
    el.shareDialog.close();
    showToast(t('importOk'));
    renderAll();
  });

  // Share Dialog
  el.nativeShareBtn.addEventListener('click', () => shareLink(el.nativeShareBtn, { includeRoom: false }));
  el.shareBoardBtn.addEventListener('click', () => exportBoardPng(el.shareBoardBtn));
  el.showQrBtn.addEventListener('click', () => {
    el.shareDialog.close();
    renderQrInto(el.qrBox, buildShareUrl({ includeRoom: false }));
    el.qrDialog.showModal();
  });
  el.copyShareUrlBtn.addEventListener('click', () => copyText(buildShareUrl({ includeRoom: false }), el.copyShareUrlBtn));
  el.shareRoomLinkBtn.addEventListener('click', () => copyText(buildShareUrl(), el.shareRoomLinkBtn));
  el.shareRoomQrBtn.addEventListener('click', () => {
    el.shareDialog.close();
    renderQrInto(el.qrBox, buildShareUrl());
    el.qrDialog.showModal();
  });

  // P2P Dialog Tabs & Actions
  function setPvpTab(tab) {
    el.pvpTabCreate.setAttribute('aria-pressed', String(tab === 'create'));
    el.pvpTabJoin.setAttribute('aria-pressed', String(tab === 'join'));
    el.pvpTabLocal.setAttribute('aria-pressed', String(tab === 'local'));
    el.pvpPaneCreate.hidden = tab !== 'create';
    el.pvpPaneJoin.hidden = tab !== 'join';
    el.pvpPaneLocal.hidden = tab !== 'local';
  }
  el.pvpTabCreate.addEventListener('click', () => setPvpTab('create'));
  el.pvpTabJoin.addEventListener('click', () => setPvpTab('join'));
  el.pvpTabLocal.addEventListener('click', () => setPvpTab('local'));

  el.pvpCreateBtn.addEventListener('click', () => {
    const code = P2P.generateRoomCode();
    startPvpSession('host', code, Number(el.pvpKomiSelect.value), el.pvpAssistSelect.value);
  });
  el.pvpJoinBtn.addEventListener('click', () => {
    const code = P2P.sanitizeRoomCode(el.pvpCodeInput.value);
    if (code.length < 4) {
      el.pvpErrorText.textContent = t('pvpRoomNotFound');
      el.pvpErrorText.hidden = false;
      return;
    }
    startPvpSession('guest', code, defaultKomi, 'off');
  });
  el.pvpStartLocalBtn.addEventListener('click', () => {
    el.pvpDialog.close();
    leavePvpQuietly();
    cancelAI();
    stopStudyAutoPlay();
    exitStudyGuessMode(true);
    assistRule = el.pvpLocalAssistSelect.value;
    el.localAssistSelect.value = assistRule;
    mode = 'local';
    state = E.createState({ komi: Number(el.pvpLocalKomiSelect.value) });
    renderAll();
  });
  el.pvpCopyBtn.addEventListener('click', () => copyText(buildShareUrl(), el.pvpCopyBtn));
  el.pvpLeaveBtn.addEventListener('click', () => {
    leavePvpQuietly();
    el.pvpDialog.close();
    mode = 'ai';
    renderAll();
  });
  el.pvpRulesBtn.addEventListener('click', () => {
    el.pvpLobbyView.hidden = true;
    el.pvpActiveView.hidden = false;
    el.pvpDialog.showModal();
  });
  el.pvpMidAssistSelect.addEventListener('change', () => {
    if (mode !== 'online' || !pvpSession) return;
    const desired = el.pvpMidAssistSelect.value;
    pvpSession.send({ type: 'assist_req', rule: desired });
    showToast(t('pvpAssistWaiting'), el.pvpMidAssistSelect);
  });
  el.pvpAcceptBtn.addEventListener('click', () => {
    if (!pendingConsent || !pvpSession) return;
    const consent = pendingConsent;
    pendingConsent = null;
    el.pvpConsentBanner.hidden = true;
    if (consent.kind === 'assist') {
      assistRule = consent.rule;
      el.pvpMidAssistSelect.value = assistRule;
      pvpSession.send({ type: 'assist_resp', accepted: true, rule: assistRule });
      renderAll();
    } else if (consent.kind === 'undo') {
      const ok = consent.ply === state.history.length && state.history.length > 0;
      pvpSession.send({ type: 'undo_resp', accepted: ok, ply: consent.ply });
      if (ok) {
        E.undo(state);
        myScoreAgreed = false;
        peerScoreAgreed = false;
        broadcastSpectatorState();
        showToast(t('pvpUndoAccepted'));
        renderAll();
      }
    }
  });
  el.pvpDeclineBtn.addEventListener('click', () => {
    if (!pendingConsent || !pvpSession) return;
    const consent = pendingConsent;
    pendingConsent = null;
    el.pvpConsentBanner.hidden = true;
    if (consent.kind === 'assist') {
      pvpSession.send({ type: 'assist_resp', accepted: false, rule: consent.rule });
    } else if (consent.kind === 'undo') {
      pvpSession.send({ type: 'undo_resp', accepted: false, ply: consent.ply });
    }
  });

  // Expose update-safety check for site.js
  window.__go9x9CanUpdate = () => state.history.length === 0 && !pvpSession;

  // Initialize from versioned storage & URL parameters
  if (typeof RELEASE !== 'undefined') el.version.textContent = RELEASE;
  const prefs = loadPrefs();
  langPref = prefs.lang;
  const urlParams = new URLSearchParams(location.search);
  const urlLang = matchLanguage(urlParams.get('lang'));
  if (urlLang) langPref = urlLang;

  aiLevel = prefs.level;
  defaultKomi = prefs.komi;
  evalStrength = prefs.evalStrength;
  bgTheme = prefs.bgTheme || 'warm';
  bgCustom = prefs.bgCustom || '#f4f1e8';
  el.evalStrengthSelect.value = evalStrength;
  applyBgTheme(bgTheme, bgCustom);
  for (const sw of document.querySelectorAll('.bg-swatch')) {
    sw.addEventListener('click', () => {
      bgTheme = sw.dataset.bgTheme;
      savePrefs();
      applyBgTheme(bgTheme, bgCustom);
    });
  }
  const bgPicker = $('bgColorPicker');
  if (bgPicker) {
    bgPicker.addEventListener('input', () => {
      bgTheme = 'custom';
      bgCustom = bgPicker.value;
      savePrefs();
      applyBgTheme('custom', bgCustom);
    });
  }

  state = E.createState({ komi: defaultKomi });

  // Restore position or room from URL
  const roomParam = P2P.sanitizeRoomCode(urlParams.get('room'));
  const posParam = urlParams.get('pos');
  const mParam = urlParams.get('m');
  if (roomParam.length >= 4) {
    applyLanguage();
    el.pvpDialog.showModal();
    startPvpSession('guest', roomParam, defaultKomi, 'off');
  } else {
    if (posParam || mParam) {
      const parsed = E.parseNotation(location.href);
      if (parsed.ok) state = parsed.state;
    }
    applyLanguage();
  }
})();
