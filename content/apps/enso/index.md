---
name: "Enso"
summary: "Labels terminal tabs with the running program and organizes shells into workspaces with a command palette."
category: "Developer tools"
tags:
  - terminal
  - workspaces
  - coding-agents
  - native
repository: "https://github.com/enso-hq/enso"
website: "https://github.com/enso-hq/enso"
license: "GPL-3.0"
licenseUrl: "https://github.com/enso-hq/enso/blob/main/LICENSE"
download: "https://github.com/enso-hq/enso/releases"
macos: "15"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/enso-hq/enso"
  - "https://github.com/enso-hq/enso/blob/main/LICENSE"
  - "https://github.com/enso-hq/enso/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/enso-hq/enso/main/macos/Enso/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "Enso contributors; icon design by Shubhang Rajput"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Press Cmd+T to jump between shells, spaces, and commands from one search box. Enso labels each tab with its running program, showing logos for Claude, Codex, Gemini, and Ollama, plus glyphs for vim, ssh, git, and docker. Swipeable workspaces in the sidebar keep projects apart, each with its own tabs and nested folders, and Ctrl+Tab flips through recent tabs with a live preview.

You can split panes side by side with Cmd+D or stacked with Shift+Cmd+D, resizing by dragging the divider. Tabs running Claude or Codex resume their conversations after a relaunch. You can also sleep a tab to stop its shell and free memory while keeping its row and saved agent conversation. Terminal rendering runs on libghostty with your Ghostty theme, inside a SwiftUI window that follows macOS light or dark mode.

Enso Server keeps tabs running when you close or restart the app. The rudimentary `enso` and `enso sidebar` CLI creates spaces, folders, tabs, and background jobs. Sidebar commands require the app open, and calls from another terminal can pass `--session`.

Enso is pre-1.0, so expect breaking changes between releases. It requires macOS 15 or later and ships as a signed, notarized DMG. Source code is GPL-3.0, while bundled Ghostty components stay under MIT.
