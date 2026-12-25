# Audit Report — `go-9x9` (v002)

- **Date**: 2026-12-25
- **Gate 1 (Differential vs Independent Reference Model)**: 1,200 games / 60,291 legal moves / 855 captures / 3 Ko & 462 suicide rejections — **0 divergences (PASS)**.
- **Gate 2 (Invariants, Undo/Redo, SGF Round-trip, D4 8-Symmetry)**: **PASS**.
- **Gate 3 (12 Classics Legality, L3–L6 Tactical 0% Miss, `opponentLevel` Monotonicity)**: **PASS**.
- **Gate 4 (Isolated 12-Mutant Mutation Testing, v001 baseline)**: **12/12 KILLED (100% PASS)** (engine/AI unchanged in v002).
- **Gate 5 (P2P Fault Injection & Scoring Consensus)**: **PASS**.
- **Gate 6 (`verify.mjs` + Real-Browser Edge CDP E2E + `offline.html` `file://`)**:
  - `node --check` (12 JS files + `tools/smoke.mjs`) & duplicate ID scan (157 web / 149 offline): **PASS (0 issues)**.
  - `node --test tools/verify.mjs`: **11/11 PASS** (18 locales, `offline.html`, SW cache, manifest, R034/R042, archive CSP/storage isolation).
  - Edge CDP Smoke Test: **33/33 PASS** — Desktop `1280×800`, Mobile `390×844` (`en`, `zh-TW`, `ar` RTL), and `offline.html` (`file://`): **0 console/pageerror, 0 failed requests, 0px overflow, ≥44×44px tap targets, R053 share + 1.8s toast, QR `<svg>` 188×188, `?` shortcut, `history` v001 listing, `localStorage` schemaVersion 1 reload & corrupt JSON fallback, global error escape banner**.
- **L1–L6 Calibration (v001 baseline, engine/AI unchanged in v002)**:
  - L2 vs L1: **90.0%** | L3 vs L2: **85.0%** | L4 vs L3: **90.0%** | L5 vs L4: **70.0%** | L6 vs L5: **75.0%** (all in 65%–92%).
  - L4–L6 Determinism: **100%** (5/5 identical).
  - Latency P95: L1 `0.2ms`, L2 `0.2ms`, L3 `12.6ms`, L4 `25.8ms`, L5 `50.4ms` (≤ 400ms), L6 `172.8ms` (≤ 1000ms).
