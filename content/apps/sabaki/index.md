---
name: "Sabaki"
summary: "A Go board and SGF editor for reviewing games, annotating variations and playing against GTP engines."
category: "Games"
tags:
  - board-games
  - cross-platform
  - editor
  - analysis
repository: https://github.com/SabakiHQ/Sabaki
website: https://sabaki.yichuanshen.de/
license: "MIT"
licenseUrl: https://github.com/SabakiHQ/Sabaki/blob/master/LICENSE.md
download: https://github.com/SabakiHQ/Sabaki/releases
arch: both
freeDownload: true
homebrew: "sabaki"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/SabakiHQ/Sabaki
  - https://github.com/SabakiHQ/Sabaki/blob/master/LICENSE.md
  - https://github.com/SabakiHQ/Sabaki/releases
  - https://formulae.brew.sh/cask/sabaki
  - https://sabaki.yichuanshen.de/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/SabakiHQ/Sabaki/master/build/icon.icns
    credit: "Yichuan Shen and Sabaki contributors"
    license: "MIT repository asset; Sabaki name and logo retained by the project"
---

Open an SGF game record to step through moves, edit variations, and mark up the board with lines, arrows, and comments formatted in a subset of Markdown. Sabaki reads and saves SGF games and collections, and also opens wBaduk NGF and Tygem GIB files.

You can attach external GTP engines to play games or run board analysis when an engine supports it. Press Command+Shift+B to toggle the Engines sidebar, and misconfigured engines now report startup errors instead of freezing the window.

- Searches moves by board position or comment text and navigates a game tree with undo, redo, and copied variations.
- Provides a scoring tool, score estimator, guess mode, and autoplay.
- Uses fuzzy stone placement, custom backgrounds, and themeable board textures.

Sabaki runs on Electron under the MIT license, with separate macOS downloads for Apple silicon and Intel alongside Windows and Linux builds and SHA256 checksums. The latest stable release updates Electron for security fixes and blocks injected HTML attributes in comment and GTP console links.
