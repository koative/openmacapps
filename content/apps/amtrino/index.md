---
name: "amtrino"
summary: "Menu bar grid with one dot per Claude Code or Codex CLI session, pulsing while that session is mid-response."
category: "Developer tools"
tags:
  - coding-agents
  - menu-bar
  - claude-code
  - usage-tracking
repository: "https://github.com/arian-shamaei/amtrino"
website: "https://github.com/arian-shamaei/amtrino"
license: "MIT"
licenseUrl: "https://github.com/arian-shamaei/amtrino/blob/main/LICENSE"
download: "https://github.com/arian-shamaei/amtrino/releases"
macos: "13"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/arian-shamaei/amtrino"
  - "https://github.com/arian-shamaei/amtrino/blob/main/LICENSE"
  - "https://github.com/arian-shamaei/amtrino/releases"
assets:
  - path: ./assets/icon.png
    source: https://github.com/arian-shamaei/amtrino/releases/download/v0.3.1/amtrino-0.3.1.zip
    credit: amtrino contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

When you run many Claude Code or Codex CLI sessions at once, you can glance at the menu bar instead of cycling through terminal panes. Each session appears as a colored dot in a 3x3 grid, breathing while mid-response and flashing white when it finishes.

- Pin any session to a fixed slot by dragging it onto the grid, click an occupied slot to leave a gap, or click a session row to hide it.
- Open a session's submenu to jump to its terminal or send a confirmed, graceful SIGTERM to stop the agent process.
- Turn on finish notifications with the session's dot; clicking a banner jumps to its tmux pane in whatever terminal hosts it.
- Pick a built-in chime, system default, or silent alert, and edit multi-stop gradient themes or mirror the amtr TUI palette in single-session mode.
- Track sessions from the records Claude Code and Codex CLI already write on disk, without installing the amtr TUI.

amtrino needs macOS 13 or later and python3 (3.9 or newer) on your PATH. The release zip is signed and notarized by Apple, and a Homebrew cask is available in the `arian-shamaei/anthropometer` tap.

The developer says amtrino needs no account, makes no network calls, and keeps all data on your Mac. The optional bug reporter only drafts an email. Settings live in `dev.arian-shamaei.amtrino` defaults if you later want to delete them.
