---
name: "TabFlick"
summary: "Switches Chromium browser tabs in most-recently-used order with Control-Tab, plus a search panel for tabs and bookmarks."
category: "Utilities"
tags:
  - browser
  - keyboard-shortcuts
  - search
  - tab-switcher
repository: "https://github.com/lifedever/TabFlick"
website: "https://www.lifedever.com/TabFlick/"
license: "MIT"
licenseUrl: "https://github.com/lifedever/TabFlick/blob/main/LICENSE"
download: "https://github.com/lifedever/TabFlick/releases"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/lifedever/TabFlick"
  - "https://github.com/lifedever/TabFlick/blob/main/LICENSE"
  - "https://github.com/lifedever/TabFlick/releases"
  - "https://www.lifedever.com/TabFlick/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/lifedever/TabFlick/releases/download/v0.25.2/TabFlick-0.25.2-arm64.dmg"
    credit: "lifedever"
    license: "MIT; app icon from the v0.25.2 disk image, trademarks retained"
---

In Chrome, Edge, Brave, or another Chromium browser, TabFlick reorders Control-Tab to jump back to your last-used tab instead of walking the strip in order. Hold Control to move through recent tabs and release to switch, with thumbnails in a strip or grid.

- Command-E searches open and recently closed tabs, bookmarks, history, favorite folders, and apps; Option-Space opens the panel from any app.
- Press Tab to switch scopes and Command-Return for actions like copying a URL or reloading; pinyin and one-letter typos match too.
- Pinned tabs survive restarts, and Command-W resets a navigated pin to its pinned URL before closing on a second press.
- Optional idle cleanup closes unpinned, silent, ungrouped tabs after 12 hours, 24 hours, or 7 days.
- An optional Codex plugin searches local sessions from the last 30 days and opens them in ChatGPT for Mac or a terminal.

TabFlick needs macOS 14 or later, a Chromium browser 116 or later, Accessibility permission, and its companion extension loaded in Developer mode. Without the extension, Control-Tab falls back to the browser's own switching. Both Apple silicon and Intel releases are Developer ID signed and notarized.

The extension sends tab, bookmark, history, favicon, and search data only to TabFlick over a local WebSocket. TabFlick checks GitHub Releases for updates, and the Codex plugin reads local files without network requests.
