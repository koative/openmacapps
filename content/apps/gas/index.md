---
name: "gas"
summary: "Shows Claude, OpenAI Codex and Grok plan usage in the menu bar, with reset times and a forecast of when a limit runs out."
category: "AI"
tags:
  - menu-bar
  - coding-agents
  - usage-tracking
  - claude-code
repository: "https://github.com/gilador/gas"
website: "https://github.com/gilador/gas"
license: "MIT"
licenseUrl: "https://github.com/gilador/gas/blob/main/LICENSE"
download: "https://github.com/gilador/gas/releases/latest"
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
homebrew: "gilador/tap/gas"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/gilador/gas"
  - "https://github.com/gilador/gas/blob/main/LICENSE"
  - "https://github.com/gilador/gas/releases/tag/v1.0.35"
  - "https://github.com/gilador/homebrew-tap/blob/main/Casks/gas.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/gilador/gas/releases/download/v1.0.35/gas-1.0.35.dmg
    credit: gas contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

gas puts the share of your Claude, OpenAI and Grok plans that is left in the menu bar as one percentage per provider. Click it for each limit with its reset time: the 5-hour session, the weekly limit and the per-model weekly limits. A small glass panel can float on top of other windows, laid out vertically or horizontally.

The pace forecast is the part most meters lack. When your current rate would empty a limit before it resets, the row says so, for example "empty in 2h 10m". Under 30 minutes, a fuel pump symbol appears in the menu bar. Warning and critical alerts fire at 65 and 85 percent by default, and both levels can be changed.

The app reads the sign-ins that Claude Code, the Codex CLI and the Grok CLI already keep, and calls each provider's usage endpoint every five minutes. It never changes those sign-ins. When the Claude Code token expires, gas can run one short `claude -p` reply so Claude Code renews it, at most once an hour. The endpoints are undocumented, so a change on the provider's side can stop a reading until gas is updated.

Version 1.0.35 needs macOS 14 or later on Apple silicon, and the glass look needs macOS 26. It comes as a package or a disk image without a Developer ID signature, so the first launch needs Open Anyway in Privacy & Security. Grok support is off by default. The app is unofficial and not affiliated with Anthropic, OpenAI or xAI.
