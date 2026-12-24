# 9×9 Go (`go-9x9`)

Live app: **https://peterkuo.github.io/go-9x9/** · Catalog: https://peterkuo.github.io/webApps/

A calm, offline-ready 9×9 Go (Weiqi / Baduk) web app with Chinese Area Scoring (default Komi 7.5), a calibrated 6-level pure-JS MCTS + RAVE AI, classic games & tsumego study library, endgame setup, SGF import/export, and zero-server WebRTC P2P rooms with up to 8 live spectators.

## Features
- **Rules**: 9×9 board, Chinese Area Scoring (Tromp-Taylor), Komi `7.5` (`0 / 5.5 / 6.5 / 7.5`), Simple Ko + Positional Superko, no suicide, double-Pass dead-stone marking & scoring confirmation.
- **6-Level AI**: Calibrated L1–L6 MCTS + RAVE + 3×3 patterns + tactical atari/capture guard; deterministic L4–L6; `opponentLevel`-aware move evaluation.
- **Study & Endgame**: 12 curated 9×9 master games, openings, tsumego & tesuji with guess-move and play-from-here; interactive endgame/tsumego board editor with QR sharing.
- **SGF & Notation**: Copy/download `.sgf` and `.txt`, and paste SGF, coordinates, board codes, or share URLs to restore any position.
- **Two-Player P2P**: 4-digit room code + QR code + up to 8 read-only spectators + consensual computer assist + synchronized dead-stone scoring agreement.
- **Offline & PWA**: 18 languages, single-file `offline.html` (`Ctrl+S` / `⌘S`), Safari/Chrome Add to Home Screen.

## License
MIT License © 2026 TaiOne. For a neural-network Grandmaster edition powered by KataGo `b6c96`, see `go-9x9-master`.
