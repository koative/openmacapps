---
name: "Openbar"
summary: "Lists coding agent sessions at the notch, where you approve requests and reply, and adds menu bar tools."
category: "Developer tools"
tags:
  - "coding-agents"
  - "notch"
  - "menu-bar"
  - "claude-code"
  - "worktrees"
repository: "https://github.com/wrr-studio/Openbar"
website: "https://openbar.run"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/wrr-studio/Openbar/blob/main/LICENSE"
download: "https://github.com/wrr-studio/Openbar/releases/latest"
freeDownload: true
macos: "14"
arch: "apple-silicon"
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/wrr-studio/Openbar"
  - "https://github.com/wrr-studio/Openbar/releases/tag/v3.18.0"
  - "https://openbar.run"
  - "https://github.com/wrr-studio/Openbar/blob/main/README.md"
  - "https://github.com/wrr-studio/Openbar/blob/main/docs/README.md"
  - "https://github.com/wrr-studio/Openbar/blob/main/docs/PRIVACY.md"
  - "https://github.com/wrr-studio/Openbar/blob/main/docs/PERMISSIONS.md"
  - "https://github.com/wrr-studio/Openbar/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/wrr-studio/Openbar/releases/download/v3.18.0/Openbar-3.18.0.dmg", "credit": "Openbar contributors", "license": "GPL-3.0-or-later; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Openbar watches the coding agents running on your Mac and opens a panel at the notch when one needs an answer. The panel shows the full command or file diff, and you allow it, deny it or type a reply that lands in the agent's own terminal.

Claude Code, Codex, OpenCode, Gemini CLI, Copilot CLI and about two dozen other agents share one list. How much you can do from the panel depends on the agent: some accept approvals there, while Cursor and a few others only show their state. New sessions started from the panel get their own Git worktree. Setup means turning on Sessions in Settings and installing hooks, which edits the agent's configuration.

The app grew out of Vorssaint, a menu bar toolkit, and keeps its parts as separate switches:

- a volume mixer and a system monitor
- clipboard history and a file shelf
- window layouts and a window switcher with previews
- cut and paste for files in Finder

Each part asks for its own permission, and all of them are optional. Prompts and replies stay on the Mac unless you connect a Telegram or Discord bot to follow sessions from a phone. Openbar sends one anonymous usage ping a day until you switch it off.

It needs an Apple silicon Mac with macOS 14 or later. The build is self-signed and not notarized. A disk image from the browser therefore needs Open Anyway in Privacy & Security, while the project's Homebrew cask and its curl script install it without that check. Windows and Linux versions exist too.
