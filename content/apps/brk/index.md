---
name: "Brk"
summary: "Rebuilds the Arc browser on Chromium, with its sidebar, Spaces and Little Arc, plus a command bar and AI agents on your own plan."
category: "Internet"
tags:
  - browser
  - chromium
  - coding-agents
  - local-ai
  - search
alternativeTo:
  - arc
repository: "https://github.com/cyang2020/brk"
website: "https://cyang2020.github.io/brk/"
license: "MIT"
licenseUrl: "https://github.com/cyang2020/brk/blob/main/LICENSE"
download: "https://github.com/cyang2020/brk/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/cyang2020/brk"
  - "https://github.com/cyang2020/brk/blob/main/LICENSE"
  - "https://github.com/cyang2020/brk/releases/tag/v0.0.55"
  - "https://cyang2020.github.io/brk/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/cyang2020/brk/blob/main/assets/icon.png
    credit: Brk contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Brk gives people who rely on Arc a browser that keeps working the same way. It rebuilds Arc 1.170 feature by feature: the sidebar, Spaces, Favorites, pinned tabs, split view, Little Arc, Peek, Boosts, the Library and the shortcuts. Of 148 Arc features in its ledger, 126 are checked against the real app.

Arc's own developer has stopped adding features to it. Brk is a separate project with an AppKit interface over BrkCore, a patched Chromium engine whose patch series lives in the repository. Chrome Web Store extensions install as usual.

The command bar on Command-T does more than open pages. Press Tab after a keyword to switch modes:

- Arithmetic, currency, unit and time-zone conversions, answered in the bar.
- Files on the Mac, found by name or by meaning from a local index.
- Apps, emoji, dictionary lookups, colours, window placement and every menu command.
- Questions to Claude, Codex, Gemini or Cursor with the current tab attached.

The AI panel lets an agent read, compare, group and split your tabs, and it asks before running tools once it has read a page. It uses the coding agent already signed in on the Mac or your own API key, with no Brk account. Small jobs such as naming tab groups can run on local models.

An importer brings Spaces, pinned tabs and history from Arc, and bookmarks, history and passwords from Chrome-family browsers and Safari. Brk needs macOS 14 or later, with separate Apple silicon and Intel downloads. Version 0.0.55 is signed and notarized.
