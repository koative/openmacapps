---
name: "SideTerminal"
summary: "Terminal that slides in from a screen edge on mouse hover and keeps its sessions alive when hidden, built on Ghostty."
category: "Developer tools"
tags:
  - terminal
  - terminal-emulator
  - menu-bar
repository: "https://github.com/bunnysayzz/sideterminal"
website: "https://sideterminal.eu.cc"
license: "MIT"
licenseUrl: "https://github.com/bunnysayzz/sideterminal/blob/main/LICENSE"
download: "https://github.com/bunnysayzz/sideterminal/releases"
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/bunnysayzz/sideterminal"
  - "https://github.com/bunnysayzz/sideterminal/blob/main/LICENSE"
  - "https://github.com/bunnysayzz/sideterminal/releases"
  - "https://sideterminal.eu.cc"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/bunnysayzz/sideterminal/releases/download/v1.0.3/SideTerminal.dmg"
    credit: "bunnysayzz"
    license: "MIT; upstream app icon, trademarks retained"
---

Move your pointer to the left or right edge of your screen to slide open a terminal built on Ghostty's engine. Move the pointer away and the panel hides without closing your shell, so SSH connections, tmux sessions, Claude CLI runs, and long builds keep going.

You can also toggle it with a global shortcut (defaulting to Command-Shift-backtick) or from the menu bar. An optional Dock icon, an on-card gear when the menu bar icon is hidden, and relaunching all open Settings. Scripts can steer the panel over DistributedNotificationCenter.

- Keeps up to 10 live sessions on a switcher shelf, each preserving its scrollback and running programs.
- Stays open while you type, select, drag, or scroll, and stays put when the Dock shares the same screen edge.
- Remembers your working directory across restarts and reboots.
- Applies settings live and includes a shortcut recorder that rejects taken combinations.

SideTerminal needs macOS 14 or later on Apple silicon. Because the DMG is unsigned and unnotarized, Gatekeeper blocks the first launch until you clear the quarantine attribute or choose Open Anyway in System Settings. Building from source requires the macOS 26 SDK and Xcode Command Line Tools. Sparkle checks for updates in the background and waits for your approval before installing.
