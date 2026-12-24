---
name: "Muxy"
summary: "A terminal multiplexer app with split panes, background and remote sessions, git worktrees and coding-agent integrations."
category: "Developer tools"
tags:
  - terminal
  - git
  - coding-agents
  - themes
  - cross-platform
  - terminal-emulator
repository: https://github.com/muxy-app/muxy
website: https://muxy.app
license: "Apache-2.0"
licenseUrl: https://github.com/muxy-app/muxy/blob/main/LICENSE
download: https://github.com/muxy-app/muxy/releases
macos: "14"
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/muxy-app/muxy
  - https://github.com/muxy-app/muxy/blob/main/LICENSE
  - https://github.com/muxy-app/muxy/releases/tag/v2.2.0
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/muxy-app/muxy/main/packaging/macos/AppIcon.png
    credit: "Muxy"
    license: "MIT repository asset; trademarks retained"
---

Run long-lived terminal sessions in the background or on a remote host, then pick them up again in split panes on your Mac. Built with Rust, GPUI, and libghostty, Muxy adds git worktrees, extensions, AI coding agent integrations, a TUI, and mobile companion apps for iOS and Android. You can filter open tabs from the sidebar footer, hide worktrees without deleting them, and choose from contrast-tuned themes.

A separate `muxy` CLI and server run on macOS and Linux without the desktop app, available via `brew install muxy-app/tap/muxy-cli`, while the Mac app installs with `brew install --cask muxy-app/tap/muxy` or the release DMG.

Muxy requires macOS 14 or newer. The desktop app runs on both Apple Silicon and Intel Macs. Windows 11 builds ship as portable x64 and ARM64 archives, while Linux support on Ubuntu 24.04 is marked experimental for x86_64 and ARM64. Current code uses the Apache 2.0 license. Contributions made before the switch remain under MIT.
