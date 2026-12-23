---
name: "KChess"
summary: "Plays chess against Stockfish or on Lichess, reviews your games and trains you on puzzles and your own mistakes."
category: "Games"
tags:
  - chess
  - games
  - offline
  - cross-platform
repository: "https://github.com/ketansingrole/KChess"
website: "https://ketansingrole.github.io/KChess/"
license: "GPL-3.0"
licenseUrl: "https://github.com/ketansingrole/KChess/blob/main/LICENSE"
download: "https://github.com/ketansingrole/KChess/releases/latest"
macos: "12"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/ketansingrole/KChess"
  - "https://github.com/ketansingrole/KChess/blob/main/LICENSE"
  - "https://github.com/ketansingrole/KChess/releases/tag/v2026.12.2"
  - "https://ketansingrole.github.io/KChess/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/ketansingrole/KChess/blob/main/apps/gpui/build/icon.icns
    credit: KChess contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Start a game in KChess against Stockfish, at one of 12 levels that begin around 800 Elo, or sign in to Lichess and play other people. Lichess games support clocks, challenges, variants, tournaments and takebacks.

Afterwards the app goes through each game with Stockfish. It scores your accuracy, marks the mistakes and builds drills from the positions you got wrong. You can bring in earlier games as well: Lichess history syncs once you connect an account, and Chess.com games come from a public username without a login.

Training covers more than your own errors:

- Lichess puzzles, rated or offline, plus the timed Storm, Streak and Rush modes
- endgame and coordinate practice
- an opening explorer
- moves spoken aloud, such as "knight F three"

Speech is recognized on your Mac, in English only, and the app asks you to confirm a move before playing it. You can follow friends to see their ratings and keep their games for reading offline.

Playing the computer needs no account or connection. Rated puzzles and online games are recorded on your Lichess account, and a settings page counts every request made to that site.

The download contains the Stockfish and Fairy-Stockfish engines, which explains its size of about 140 MB. This build is for Apple silicon Macs with macOS 12 or later, and Apple has notarized it. KChess is also on the Mac App Store. A command-line version ships beside the app and shares its games and settings.
