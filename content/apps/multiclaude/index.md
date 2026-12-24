---
name: "MultiClaude"
summary: "Menu bar manager that runs several Claude desktop accounts side by side, each with its own profile and data folder."
category: "Productivity"
tags:
  - claude-code
  - profiles
  - chat
  - menu-bar
repository: "https://github.com/QuentinCar0n/multiclaude"
website: "https://quentincar0n.github.io/multiclaude/"
license: "Apache-2.0"
licenseUrl: "https://github.com/QuentinCar0n/multiclaude/blob/main/LICENSE"
download: "https://github.com/QuentinCar0n/multiclaude/releases/latest"
macos: "15"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/QuentinCar0n/multiclaude"
  - "https://github.com/QuentinCar0n/multiclaude/blob/main/LICENSE"
  - "https://github.com/QuentinCar0n/multiclaude/releases/latest"
  - "https://quentincar0n.github.io/multiclaude/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/QuentinCar0n/multiclaude/releases/download/v1.6.1/MultiClaude-1.6.1.zip"
    credit: "Soma Labs"
    license: "Apache-2.0; upstream app icon, trademarks retained"
---

Click the menu bar icon to open separate Claude desktop accounts at the same time, each with its own profile, sign-in, chats, and settings. You can see which accounts are running, bring a window forward, quit one account at a time, and keep Google or SSO sign-ins landing in the right window. MultiClaude also adds a `multiclaude` command-line tool. An optional recolored launcher app per account helps you tell windows apart in the Dock.

For Claude Code, each profile opens Terminal under its own `CLAUDE_CONFIG_DIR`, and account groups let chosen profiles share memory, skills, and session history. You can copy MCP servers between profiles, view daily and six-month token usage, and keep transcripts past their 30-day cleanup. Optional Keep Awake settings hold off sleep during long runs, including with the lid closed.

MultiClaude requires macOS 15 or later, runs on Apple silicon and Intel, and expects the Claude desktop app in `/Applications`. Release builds are signed with a Developer ID and notarized by Apple. The app checks GitHub once a day for updates and installs them automatically unless you set it to Ask First to prompt before installing, or Off to stop checking. The developer says there are no analytics. MultiClaude contacts `claude.ai` only if you enable Show Chat Limits.
