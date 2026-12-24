---
name: "ClaudeCodexBattery"
summary: "Menu bar battery icons for remaining Claude Code and Codex usage limits, with reset times in the dropdown."
category: "AI"
tags:
  - usage-tracking
  - coding-agents
  - menu-bar
repository: "https://github.com/dennykim123/claude-codex-battery"
website: "https://github.com/dennykim123/claude-codex-battery"
license: "MIT"
licenseUrl: "https://github.com/dennykim123/claude-codex-battery/blob/main/LICENSE"
download: "https://github.com/dennykim123/claude-codex-battery/releases/latest"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/dennykim123/claude-codex-battery"
  - "https://github.com/dennykim123/claude-codex-battery/blob/main/LICENSE"
  - "https://github.com/dennykim123/claude-codex-battery/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/dennykim123/claude-codex-battery/main/app/AppIcon.icns"
    credit: "Denny Kim"
    license: "MIT; upstream app icon, trademarks retained"
---

Stop typing `/usage` to check remaining Claude Code and Codex quota by keeping battery icons in your menu bar. Each battery shows remaining percentage: green at 50% or above, amber below 50%, and red below 20%. Click the icon for 5-hour, weekly, and top-model limits, reset times, and an optional `ccusage` cost breakdown.

It reads only accounts signed in on your Mac, using existing Claude Code and Codex logins. Without a login, no quota data appears. Codex falls back to local session logs when offline. The native app tracks multiple Claude and Codex accounts, whereas the SwiftBar plugin reads only the default login.

Choose the signed, notarized native app with no extra prerequisites, or the SwiftBar plugin, which needs SwiftBar and bun. Settings include multiple UI languages, an optional pixel mascot, and account switching, while native app updates check GitHub daily and verify the Developer ID signature before replacing the app.

Claude OAuth tokens go only to `api.anthropic.com` and Codex tokens go only to `chatgpt.com`. No API keys or conversation text are read. No usage data is uploaded.
