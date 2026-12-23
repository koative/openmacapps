---
name: "TokenGauge"
summary: "Shows how much Claude Code and Codex quota is left in the menu bar, and whether it will last until the reset."
category: "Developer tools"
tags:
  - usage-tracking
  - coding-agents
  - claude-code
  - codex
  - menu-bar
  - statistics
repository: https://github.com/StevenACZ/TokenGauge
website: https://tokengauge.stevenacz.com/
license: "MIT"
licenseUrl: https://github.com/StevenACZ/TokenGauge/blob/main/LICENSE
download: https://github.com/StevenACZ/TokenGauge/releases/latest
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: stevenacz/tap/tokengauge
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/StevenACZ/TokenGauge
  - https://github.com/StevenACZ/TokenGauge/blob/main/LICENSE
  - https://github.com/StevenACZ/TokenGauge/releases/tag/v1.12.2
  - https://tokengauge.stevenacz.com/
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/StevenACZ/TokenGauge/releases/download/v1.12.2/TokenGauge-1.12.2.dmg
    credit: TokenGauge contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

TokenGauge keeps your remaining Claude Code and Codex quota in the menu bar. Click it for reset times and a forecast that says whether the current session and the weekly limit will last at your present pace.

- The menu bar can show percentages, small bars or rings, for one limit or several.
- A week view and a year calendar show how much you used each day, with streaks and the models involved.
- Several Claude accounts can be followed at the same time, each with its own color.
- A button hides your email address before you take a screenshot.

History is stored in a local database, so it stays available after the tools delete their own logs. Days without data are marked as missing and are not counted as zero.

You need Codex CLI or Claude Code installed and signed in with a subscription. No API key is involved. For Claude, the app reads the sign-in that Claude Code saved in your Keychain, and macOS may ask you to allow this. If that sign-in expires, TokenGauge can start Claude Code briefly to renew it, after you have agreed once.

The numbers come from the providers and depend on your plan. If their format changes, readings can stop until the app is updated, and old values are labeled as such.

Only Claude and OpenAI's Codex are covered. The interface is in English and Spanish. Version 1.12.2 needs Apple silicon and macOS 14 or later, and it is signed and notarized.
