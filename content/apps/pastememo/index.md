---
name: "PasteMemo"
summary: "A clipboard manager that sorts copied items by type, previews them, and pastes clips as text, files or paths."
category: "Productivity"
tags:
  - clipboard
  - history
  - keyboard-shortcuts
  - clipboard-manager
alternativeTo:
  - paste
repository: https://github.com/lifedever/PasteMemo-app
website: https://www.lifedever.com/PasteMemo/
license: "GPL-3.0"
licenseUrl: https://github.com/lifedever/PasteMemo-app/blob/develop/LICENSE
download: https://github.com/lifedever/PasteMemo-app/releases
macos: "14"
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/lifedever/PasteMemo-app
  - https://github.com/lifedever/PasteMemo-app/blob/develop/LICENSE
  - https://github.com/lifedever/PasteMemo-app/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/lifedever/PasteMemo-app/develop/Sources/Resources/AppIcon.icns
    credit: "lifedever and PasteMemo contributors"
    license: "GPL-3.0 repository asset; trademarks retained"
---

Press Cmd+Shift+V to open PasteMemo's Quick Paste panel, paste directly with Cmd+1 through Cmd+9, or press Shift+Enter to paste and submit. It sorts text, links, images, code, colors, phone numbers, and files into a searchable history with previews and pinning.

You can paste text as a `.txt` file, screenshots as images, or clips as paths and filenames. PasteMemo is an open-source alternative to Paste under GPL-3.0.

- Relay Mode queues multiple clips or splits text by delimiter to paste in order.
- Automation rules run on copy or on demand to clean URLs, reformat JSON, or POST to a webhook.
- An MCP bridge connects Claude Code, Cursor, Codex, and Cline, filtering sensitive clips by default.
- Storage tools show space per item, convert TIFFs to PNG, and let you keep history forever or auto-delete after 1 to 365 days.

PasteMemo requires macOS 14 or later on Apple silicon or Intel. It is not notarized yet, so macOS blocks the first launch; allow it with `xattr -cr /Applications/PasteMemo.app` or Open Anyway in System Settings. Right-click Open no longer works on macOS 15 and 26. You can ignore password managers, and sensitive clips are masked and auto-deleted after 10 minutes to 7 days.
