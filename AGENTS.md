# 9×9 Go (`go-9x9`) — Project Guide

- Follow `../webapp-kit/AGENTS.md`, `../webapp-kit/docs/TWO-PLAYER-GAME-SPEC.md`, and `../webapp-kit/docs/KNOWLEDGE-TWO-PLAYER.md`.
- Always read `docs/HANDOFF.md` and `docs/KNOWLEDGE.md` before editing.
- License: **MIT** (pure-JS lightweight edition; heavy neural network edition lives in sibling `../go-9x9-master`).
- Rules baseline: **9×9 Go**, **Chinese Area Scoring (Tromp-Taylor semantics: live stones + surrounded territory)**, default **Komi 7.5** (configurable `0 / 5.5 / 6.5 / 7.5`), **Simple Ko + Positional Superko**, **no suicide**, double-Pass dead-stone marking confirmation.
- Commands:
  - Build offline HTML: `node tools/offline.mjs`
  - Verify kit & 18 locales: `node --test tools/verify.mjs`
  - Run Gates 1–5: `node tools/audit-go.mjs && node tools/audit-mutation.mjs`
  - Calibrate L1–L6: `node tools/calibrate-levels.mjs 20`
  - LAN preview: `node tools/preview.mjs 4192 --lan 192.168.1.25`
