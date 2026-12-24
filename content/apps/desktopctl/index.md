---
name: "DesktopCtl"
summary: "Local runtime that lets AI agents read the screen and control the mouse and keyboard, through a menu-bar app and a CLI."
category: "AI"
tags:
  - agents
  - automation
  - computer-use
  - developer-utilities
repository: "https://github.com/yaroshevych/desktopctl"
website: "https://desktopctl.com"
license: "MIT"
licenseUrl: "https://github.com/yaroshevych/desktopctl/blob/main/LICENSE.txt"
download: "https://github.com/yaroshevych/desktopctl/releases"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/yaroshevych/desktopctl"
  - "https://github.com/yaroshevych/desktopctl/blob/main/LICENSE.txt"
  - "https://github.com/yaroshevych/desktopctl/releases"
  - "https://desktopctl.com"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/yaroshevych/desktopctl/releases/download/v0.3.0/DesktopCtl-v0.3.0-macos.zip"
    credit: "Oleg Yaroshevych"
    license: "MIT; upstream app icon, trademarks retained"
---

Press `Option-Space` to open DesktopCtl's overlay launcher, or drive its CLI from an AI agent to read your screen and control the mouse and keyboard. It combines a menu bar app (`DesktopCtl.app`), a headless service (`desktopctld`) for perception and execution, and a stateless `desktopctl` command-line tool over local IPC. GPU-accelerated OCR converts screen contents into text tokens, so any AI model can use it without vision.

The project is in active development with macOS as its primary target.

- Automates clicks, typing, and waits with `--text` and `--token` selectors, coordinate fallback, and post-action verification.
- Lists and invokes native macOS menus through Accessibility using returned `#menu_*` IDs.
- Returns JSON output with window context including selected text, document URLs, and bounded accessibility content.
- Connects the launcher to Pi, Codex CLI, Goose, and OpenCode with session history and resume support in Kitty and Terminal.

DesktopCtl supports Apple silicon Macs only and needs Accessibility and Screen Recording permissions for `DesktopCtl.app`. Releases are ad-hoc signed, not Developer ID signed or notarized; the install script strips the quarantine attribute from only the installed app and CLI. Everything runs locally without a cloud dependency or sending screenshots to the cloud. Settings, logs, and disposable screenshots stay under `DESKTOPCTL_HOME`, `XDG_DATA_HOME/desktopctl`, or `~/.local/share/desktopctl`.
