---
name: "Copia"
summary: "Keeps everything you copy, searches it, and pastes several items at once or one by one."
category: "Productivity"
tags:
  - "clipboard-manager"
  - "clipboard-history"
  - "paste-queue"
  - "keyboard-shortcuts"
  - "quick-look"
alternativeTo: ["paste"]
repository: "https://github.com/geragarazagh/copia"
website: "https://geragaraza.com/apps/copia/"
license: "MIT"
licenseUrl: "https://github.com/geragarazagh/copia/blob/main/LICENSE"
download: "https://github.com/geragarazagh/copia/releases/latest"
freeDownload: true
macos: "13"
arch: "apple-silicon"
notarized: true
homebrew: "geragarazagh/tap/copia"
featured: false
added: "2026-12-30"
verified: "2026-12-30"
screenshots: []
sources:
  - "https://github.com/geragarazagh/copia"
  - "https://github.com/geragarazagh/copia/releases/tag/v0.12"
  - "https://geragaraza.com/apps/copia/"
  - "https://github.com/geragarazagh/copia/blob/main/AGENTS.md"
  - "https://github.com/geragarazagh/copia/blob/main/skills/copia/SKILL.md"
  - "https://github.com/geragarazagh/copia/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/geragarazagh/copia/blob/main/docs/icon.png", "credit": "Copia contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Press Option-Command-C and the things you copied appear in a panel over the current app: text, links, pictures, files, colors. Pick one and press Return to paste it. Pick several and they are pasted together, in the order you picked them.

For forms and lists there is the Paste Queue. Copy a few things or pick them from the history, then press Command-V again and again, and each press pastes the next one.

- Search also finds words inside copied pictures, and text typed in the wrong keyboard layout.
- Space opens a file, a picture or a link in Quick Look. Text can be edited right there.
- Show in Browser goes back to the web page a text was copied from, at the copied words.
- Deleted items wait in Recently Deleted for 30 days.

Unlike Paste, Copia does not sync between devices: the history stays in one folder on the Mac. Copies from password managers are kept as well, hidden, and `copia-cli` leaves them out unless you ask for them. No list of apps to ignore is offered.

Two things go over the network besides updates. Copia fetches a missing icon from the site of a copied link, and macOS loads a page when you open its link in Quick Look.

Pasting straight into apps needs the Accessibility permission; copying from the history does not. Version 0.12 needs an Apple silicon Mac with macOS 13 or later, and the build is signed and notarized.
