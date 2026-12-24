# Audit Report — `go-9x9` (v001)

- **Date**: 2026-12-25
- **Gate 1 (Differential vs Independent Reference Model)**: 1,200 games / 60,291 legal moves / 855 captures / 3 Ko & 462 suicide rejections — **0 divergences (PASS)**.
- **Gate 2 (Invariants, Undo/Redo, SGF Round-trip, D4 8-Symmetry)**: **PASS**.
- **Gate 3 (12 Classics Legality, L3–L6 Tactical 0% Miss, `opponentLevel` Monotonicity)**: **PASS**.
- **Gate 4 (Isolated 12-Mutant Mutation Testing)**: **12/12 KILLED (100% PASS)**.
- **Gate 5 (P2P Fault Injection & Scoring Consensus)**: **PASS**.
- **Gate 6 (`verify.mjs` + Real-Browser E2E)**:
  - `node --test tools/verify.mjs`: **11/11 PASS** (18 locales, `offline.html`, SW cache, manifest, R034/R042).
  - Desktop `1280×800`: **0 errors, 0px overflow, QR `<svg>` 188×188 visible, Study/Setup/SGF/Eval PASS**.
  - Mobile `390×844`: **0 errors, 0px overflow, QR `<svg>` 188×188 visible, Study/Setup/SGF/Eval PASS**.
- **L1–L6 Calibration (`tools/calibrate-levels.mjs 20`)**:
  - L2 vs L1: **90.0%** | L3 vs L2: **85.0%** | L4 vs L3: **90.0%** | L5 vs L4: **70.0%** | L6 vs L5: **75.0%** (all in 65%–92%).
  - L4–L6 Determinism: **100%** (5/5 identical).
  - Latency P95: L1 `0.2ms`, L2 `0.2ms`, L3 `12.6ms`, L4 `25.8ms`, L5 `50.4ms` (≤ 400ms), L6 `172.8ms` (≤ 1000ms).
