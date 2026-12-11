---
name: "Paste It!"
summary: "Keeps a searchable visual history of copied text, links, files and screenshots, with on-device OCR, folders and a paste queue."
category: "Productivity"
tags:
  - clipboard
  - clipboard-manager
  - ocr
  - menu-bar
alternativeTo:
  - paste
repository: "https://github.com/yipeng-git/paste-it"
website: "https://paste-it.app"
license: "MIT"
licenseUrl: "https://github.com/yipeng-git/paste-it/blob/mac-v0.2.11/LICENSE"
download: "https://github.com/yipeng-git/paste-it/releases/latest"
macos: "14"
arch: both
notarized: true
homebrew: "yipeng-git/tap/paste-it"
freeDownload: true
featured: false
added: "2026-12-11"
verified: "2026-12-11"
icon: "./assets/icon.png"
screenshots:
  - src: ./assets/screenshot.png
    alt: "Horizontal card strip in Paste It! showing copied text, links and screenshots with folder tabs and search."
    source: https://github.com/yipeng-git/paste-it/blob/main/docs/screenshots/paste-it-history-panel.png
    credit: "Paste It! contributors"
sources:
  - "https://github.com/yipeng-git/paste-it"
  - "https://github.com/yipeng-git/paste-it/blob/mac-v0.2.11/LICENSE"
  - "https://github.com/yipeng-git/paste-it/releases/tag/mac-v0.2.11"
  - "https://paste-it.app"
  - "https://github.com/yipeng-git/homebrew-tap/blob/main/Casks/paste-it.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/yipeng-git/paste-it/blob/main/Resources/AppIcon.png
    credit: "Paste It! contributors"
    license: "MIT; upstream app icon, trademarks retained"
  - path: ./assets/screenshot.png
    source: https://github.com/yipeng-git/paste-it/blob/main/docs/screenshots/paste-it-history-panel.png
    credit: "Paste It! contributors"
    license: "MIT; upstream documentation screenshot, trademarks retained"
---

Press `Shift-Command-V` and a row of horizontal cards slides up along the bottom of the screen, showing recent text, links, files, colors and images. Type to filter the strip, press `Space` to open a larger preview or edit text in place, and press `Return` to paste into the frontmost window.

Apple Vision runs in the background on every copied image. Screenshots become searchable by the English or Chinese words inside them, and right-clicking an image card copies the recognized text without pasting the picture.

- `Pinned` and up to three custom folders keep recurring snippets separate from rolling history.
- `Shift-Command-C` opens Paste Stack, a floating queue that collects several copies and pastes them one by one in oldest-first or newest-first order as you press `Command-V`.
- `Control-Command-V` pastes the current clipboard once as plain text and restores the original formatted item afterward.
- Turning on MCP in the menu bar starts a read-only local HTTP server at `http://127.0.0.1:17321/mcp` so Claude Code, Cursor or Codex can search saved clips and OCR text.

Direct pasting into other apps and automatic queue advancement require the macOS Accessibility permission; explicit copying with `Command-C` works without it. Password-manager and concealed pasteboard types are skipped by default.

Unlike Paste, `Paste It!` has no iOS app, iCloud sync or shared team boards. Everything stays in a local database on one Mac, and official builds include an anonymous analytics toggle in Settings that can be turned off. Global shortcuts in version 0.2.11 are fixed rather than user-remappable.
