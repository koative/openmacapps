---
name: "Codex Reset Watcher"
summary: "Shows remaining Codex weekly usage, banked reset credits, and expiry dates from your local Codex Desktop login."
category: "AI"
tags:
  - usage-tracking
  - coding-agents
  - menu-bar
repository: "https://github.com/jordan-edai/codex-reset-watcher"
website: "https://github.com/jordan-edai/codex-reset-watcher"
license: "MIT"
licenseUrl: "https://github.com/jordan-edai/codex-reset-watcher/blob/main/LICENSE"
download: "https://github.com/jordan-edai/codex-reset-watcher/releases/latest"
macos: "14"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/jordan-edai/codex-reset-watcher"
  - "https://github.com/jordan-edai/codex-reset-watcher/blob/main/LICENSE"
  - "https://github.com/jordan-edai/codex-reset-watcher/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/jordan-edai/codex-reset-watcher/main/Assets/AppIcon.png"
    credit: "Jordan Wilson"
    license: "MIT; upstream app icon, trademarks retained"
---

Before you burn a banked Codex reset credit, check the menu bar for your remaining weekly percentage and reset weekday. Codex Reset Watcher reads your signed-in Codex Desktop login from `~/.codex/auth.json` and reports the capacity left.

- Shows your weekly usage bar in green, amber, or red, plus banked reset credits and their expiry dates.
- Marks loading, partial, signed-out, and failed states clearly instead of showing missing data as zero or live numbers.
- Gives rule-based advice on using or holding a reset credit, waiting for a refill, and warns before credits expire today.
- Keeps local snapshots of previously seen Codex accounts in the desktop window, labeled as cached or stale.
- Shares Light, Dark, and Auto appearance modes across the menu dropdown and main window.

Requires macOS 14 or newer and a signed-in Codex Desktop app, with no API key. The app is read-only. It does not redeem resets, change your account, or send analytics. It calls two internal HTTPS endpoints on `chatgpt.com` with your saved bearer token and active account ID when present. Local snapshots omit tokens, raw auth files, and cookies, and while Codex omits the former 5-hour window, the menu bar title tracks weekly capacity only.

This unofficial tool is not affiliated with OpenAI, and its internal endpoints may change without notice. Release builds are ad-hoc signed rather than notarized. You may need to right-click the app and choose Open on first launch.
