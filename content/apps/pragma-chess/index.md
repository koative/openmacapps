---
name: "Pragma Chess"
summary: "Keeps chess game databases, analyses positions with an engine that explains moves, and plays on lichess and freechess."
category: "Games"
tags:
  - chess
  - board-games
  - games
  - cross-platform
repository: "https://github.com/francescobianco/pragma-chess"
website: "https://yafb.net/pragma-chess/"
license: "MIT"
licenseUrl: "https://github.com/francescobianco/pragma-chess/blob/main/LICENSE"
download: "https://github.com/francescobianco/pragma-chess/releases/latest"
macos: "12"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/francescobianco/pragma-chess"
  - "https://github.com/francescobianco/pragma-chess/blob/main/LICENSE"
  - "https://github.com/francescobianco/pragma-chess/releases/tag/v0.4.0"
  - "https://yafb.net/pragma-chess/"
  - "https://yafb.net/pragma-chess/en/guide/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/francescobianco/pragma-chess/releases/download/v0.4.0/PragmaChess-0.4.0-macos-arm64.dmg
    credit: Pragma Chess contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Pragma Chess holds your chess games and helps you study them. You import PGN files, ChessBase files or your games from lichess.org and chess.com, then search millions of games by position in a few seconds.

Press E on any move and the board explains it. Arrows show the material that falls and the reply that makes the difference, rather than only an evaluation number. Analysis uses Stockfish or any UCI engine.

- A training mode plays the engine from your own opening book, and a tutor stops you on mistakes and offers a takeback or an explanation.
- Polyglot opening books and books kept as databases of named lines.
- Online play on lichess.org and freechess.org from the same board, with the engine off, clocks on and an estimated Elo for both sides after the game.
- Your folder syncs over FTP, WebDAV or Git, and an Android companion app in beta pairs with the desktop.

The interface and the guide are in English, Italian and Spanish. Builds come from GitHub Actions for Windows, macOS and Linux.

The Mac download is for Apple silicon and lists macOS 12 or later. It is ad-hoc signed and not notarized, so the first launch has to be allowed in Privacy & Security. Version 0.4.0 came out in November 2026.
