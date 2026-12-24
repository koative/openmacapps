---
name: "TokenMeter"
summary: "Tracks Claude Code rate limits, API-equivalent costs, and daily usage from Keychain tokens and local logs."
category: "Developer tools"
tags:
  - coding-agents
  - usage-tracking
  - menu-bar
  - monitoring
repository: "https://github.com/Priyans-hu/tokenmeter"
website: "https://priyans-hu.github.io/tokenmeter/"
license: "MIT"
licenseUrl: "https://github.com/Priyans-hu/tokenmeter/blob/main/LICENSE"
download: "https://github.com/Priyans-hu/tokenmeter/releases"
macos: "14"
arch: apple-silicon
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Priyans-hu/tokenmeter"
  - "https://github.com/Priyans-hu/tokenmeter/blob/main/LICENSE"
  - "https://github.com/Priyans-hu/tokenmeter/releases"
  - "https://priyans-hu.github.io/tokenmeter/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/Priyans-hu/tokenmeter/blob/main/TokenMeter/TokenMeter/Resources/AppIcon.icns"
    credit: "Priyanshu"
    license: "MIT; upstream app icon, trademarks retained"
---

Watch your Claude Code session and weekly rate limits from the menu bar instead of opening a dashboard. TokenMeter shows reset times and sends macOS alerts when either window hits 80%. It refreshes every 5 minutes. Hovering over a limit bar displays input and output token counts. The app also reads local JSONL logs from `~/.claude/projects/` and `~/.config/claude/projects/`. It charts an hour-by-day activity heatmap, daily costs over 7, 14, or 30 days, and per-model usage for Opus, Sonnet, and Haiku.

All dollar figures are API-equivalent estimates, not subscription charges. Subscription users pay a flat monthly fee. You need macOS 14 or later, an Apple silicon Mac for the prebuilt zip, and an existing Claude Code setup. If the Keychain token or API is unavailable, the app falls back to local log estimates based on the plan you select.

On first launch, macOS asks for Keychain access so TokenMeter can read Claude Code's OAuth token. If Gatekeeper reports the app as damaged, the README instructs you to clear the quarantine attribute with `xattr -cr /Applications/TokenMeter.app`. You can also install it through Homebrew or build from source with Swift.

TokenMeter sends your Claude Code OAuth token to `api.anthropic.com/api/oauth/usage` to fetch live utilization figures, and notifications are throttled to once per hour per window and can be toggled in Settings.
