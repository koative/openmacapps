---
name: "ClaudeCodeNotify"
summary: "Shows a floating notification when Claude Code asks for permission, waits or finishes."
category: "Developer tools"
tags:
  - claude-code
  - notifications
  - menu-bar
  - terminal
repository: "https://github.com/narlei/claudecodenotify"
website: "https://claudecodenotify.narlei.com"
license: "MIT"
licenseUrl: "https://github.com/narlei/claudecodenotify/blob/main/LICENSE"
download: "https://github.com/narlei/claudecodenotify/releases/latest"
macos: "12"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/narlei/claudecodenotify"
  - "https://github.com/narlei/claudecodenotify/blob/main/LICENSE"
  - "https://github.com/narlei/claudecodenotify/releases/latest"
  - "https://claudecodenotify.narlei.com"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/narlei/claudecodenotify/releases/download/v1.5.0/ClaudeCodeNotify.dmg"
    credit: "Narlei Moreira"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Enter on a floating banner at the top of your screen to jump straight back to the terminal running Claude Code. Alerts cover permission requests, idle prompts, and finished tasks. It detects host apps like Ghostty, iTerm, Terminal, Cursor, VS Code, and WezTerm, even over fullscreen windows.

It only notifies and never blocks tools or approves permissions, so you still respond inside the terminal. The direct download is unsigned, so macOS blocks the first launch unless you right-click the app and choose Open. Installing via Homebrew avoids that Gatekeeper warning.

Preferences let you pick per-event durations, system sounds, focus behavior, and multi-account profiles switched by global hotkeys. Banners and the menu bar show 5-hour and weekly usage bars with reset countdowns if the Claude Code CLI is installed. Open at Login uses SMAppService on macOS 13 or later and a LaunchAgent on macOS 12.

On first run, the app writes `bridge.sh` to `~/.ccnotify/`, and connecting adds hooks to `~/.claude/settings.json` after backing it up. A token-checked server listens only on `127.0.0.1`, and the developer states nothing leaves your machine. It runs on Intel and Apple silicon with macOS 12 or later.
