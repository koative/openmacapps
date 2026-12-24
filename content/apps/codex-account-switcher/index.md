---
name: "Codex Account Switcher"
summary: "Switches between multiple Codex and Antigravity accounts with local usage tracking and Desktop rollback."
category: "AI"
tags:
  - coding-agents
  - account-switcher
  - usage-tracking
  - menu-bar
repository: "https://github.com/liuzhao1225/codex-account-switcher"
website: "https://liuzhao1225.github.io/codex-account-switcher/"
license: "MIT"
licenseUrl: "https://github.com/liuzhao1225/codex-account-switcher/blob/main/LICENSE"
download: "https://github.com/liuzhao1225/codex-account-switcher/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/liuzhao1225/codex-account-switcher"
  - "https://github.com/liuzhao1225/codex-account-switcher/blob/main/LICENSE"
  - "https://github.com/liuzhao1225/codex-account-switcher/releases"
  - "https://liuzhao1225.github.io/codex-account-switcher/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/liuzhao1225/codex-account-switcher/releases/download/v0.1.27/Codex-Account-Switcher-macos-arm64.dmg"
    credit: "Zhao Liu (liuzhao1225)"
    license: "MIT; app icon, trademarks retained"
---

Sign in to personal, work, or client Codex and Antigravity accounts once, then move between them without editing config files or running Terminal commands.

Switching Codex closes Codex Desktop if it is running, swaps `~/.codex/auth.json` atomically, verifies the target identity, and reopens Desktop. If verification fails, the previous credential returns automatically. Antigravity switches update the macOS Keychain item without touching Codex Desktop.

- Tracks 7-day usage by default, optional 5-hour windows, Codex banked resets, and credit balances, with configurable low-usage alerts.
- Refreshes Codex subscription validity and renewal dates, and blocks switching on accounts whose workspace reverted.
- Includes opt-in automation that uses expiring Codex reset credits 10, 5, and 1 minute before expiry.
- Groups accounts with custom notes, within-group drag reordering, and English, Simplified Chinese, Italian, or system-default language options.

It runs on macOS 14 or later across Apple silicon and Intel. Saved profiles stay under Application Support with `0700` folder and `0600` file permissions. Idle Codex quota sessions expire after 90 seconds between 5-minute background polls, and Antigravity checks run in isolated temporary `HOME` directories. No developer-operated proxy, telemetry, or third-party forecast polling is included, and the project is not affiliated with OpenAI or Google. The build is notarized, so macOS opens it normally.
