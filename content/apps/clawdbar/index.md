---
name: "Clawdbar"
summary: "Shows Claude Code status, plan limits and permission buttons on the MacBook Pro Touch Bar."
category: "Developer tools"
tags:
  - touch-bar
  - claude-code
  - coding-agents
  - usage-tracking
  - menu-bar
repository: "https://github.com/theDeviser/clawdbar"
website: "https://thedeviser.github.io/clawdbar/"
license: "MIT"
licenseUrl: "https://github.com/theDeviser/clawdbar/blob/main/LICENSE"
download: "https://github.com/theDeviser/clawdbar/releases/latest"
freeDownload: true
macos: "12"
arch: both
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/theDeviser/clawdbar"
  - "https://github.com/theDeviser/clawdbar/blob/main/LICENSE"
  - "https://github.com/theDeviser/clawdbar/releases/tag/v1.1.1"
  - "https://thedeviser.github.io/clawdbar/"
  - "https://github.com/theDeviser/clawdbar/blob/main/SECURITY.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/theDeviser/clawdbar/releases/download/v1.1.1/Clawdbar-1.1.1.zip
    credit: Clawdbar contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Clawdbar turns the Touch Bar into a display for Claude Code. While Claude works, the strip shows the current step and a timer. When it asks for permission, buttons for Allow Once, Always Allow and Reject appear under your fingers.

A small dial shows how much of the five-hour and weekly limits is used and when they reset. If several sessions are running, the one that needs you comes first, and a tap brings its window forward. A microphone button starts Claude's voice mode in the terminal, Cursor or VS Code.

Then there is the mascot. A pixel figure acts out what Claude is doing, builds a small town during long tasks and plays short scenes when nothing happens. Scenes, sounds and widgets can each be turned off.

You need a MacBook Pro with a Touch Bar, macOS 12 or later, and Claude Code signed in with a Claude plan. Clawdbar adds hooks to Claude Code's settings and backs up each file it edits. It also needs the Accessibility permission to press keys for you, and macOS asks for that again after every update.

The app has no network code; it reads the limits from a file that Claude Code keeps on the Mac. Content reaches the Touch Bar through a private Apple interface, which a macOS update could break.

The recommended install is a Homebrew formula that builds the app on your Mac. The ready-made zip is a universal build. It is ad-hoc signed and not notarized, and is set up by running the script inside it.
