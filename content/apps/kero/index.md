---
name: "Kero"
summary: "Terminal that runs coding agents in sessions grouped by project, shows which need you and keeps them alive after you quit."
category: "Developer tools"
tags:
  - terminal-emulator
  - terminal
  - coding-agents
  - claude-code
  - ssh
  - cross-platform
repository: "https://github.com/egoist/kero"
website: "https://kero.sh"
license: "MIT"
licenseUrl: "https://github.com/egoist/kero/blob/main/LICENSE"
download: "https://github.com/egoist/kero/releases/latest"
macos: "12"
arch: both
notarized: true
freeDownload: true
homebrew: "kero"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/egoist/kero"
  - "https://github.com/egoist/kero/blob/main/LICENSE"
  - "https://github.com/egoist/kero/releases/tag/v2.1.36"
  - "https://kero.sh"
  - "https://formulae.brew.sh/cask/kero"
assets:
  - path: ./assets/icon.png
    source: https://github.com/egoist/kero/releases/download/v2.1.36/kero-2.1.36-arm64.dmg
    credit: EGOIST
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Kero runs Claude Code, Codex, a dev server or a test watcher side by side, each in its own terminal session. A sidebar groups the sessions by project and marks each pane as working, waiting, idle, failed or exited. Press Command-J to jump to the one that needs you; a notification arrives when an agent finishes, fails or gets blocked.

The sessions run in a small daemon, `kerod`, rather than in the window. Quit Kero and they keep going; open it again and every pane comes back with its scrollback.

- Kero › Install Command Line Tool puts a `kero` command on your path. Agents and scripts can use it to start sessions, split panes, type into them and read their screens.
- Remote hosts on Linux, macOS, Windows or WSL join the same sidebar over SSH or Tailscale after you install the server build there. Their agents keep running while your laptop sleeps.
- Rendering uses libghostty, so Ghostty themes, fonts and config keys apply.

Version 2.1.36 needs macOS 12 or later. The releases page has separate disk images for Apple silicon and Intel, both notarized, and the app updates itself.
