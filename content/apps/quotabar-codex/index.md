---
name: "QuotaBar"
summary: "Menu bar monitor for Codex 5-hour and weekly usage limits and reset times, read locally, with no API key needed."
category: "Developer tools"
tags:
  - usage-tracking
  - menu-bar
  - coding-agents
  - monitoring
repository: "https://github.com/RoketrP/QuotaBar"
website: "https://roketrp.github.io/QuotaBar/"
license: "MIT"
licenseUrl: "https://github.com/RoketrP/QuotaBar/blob/main/LICENSE"
download: "https://github.com/RoketrP/QuotaBar/releases/latest"
arch: apple-silicon
macos: "14"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/RoketrP/QuotaBar"
  - "https://github.com/RoketrP/QuotaBar/blob/main/LICENSE"
  - "https://github.com/RoketrP/QuotaBar/releases"
  - "https://roketrp.github.io/QuotaBar/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/RoketrP/QuotaBar/main/Sources/QuotaBar/Resources/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png"
    credit: "RoketrP"
    license: "MIT; upstream app icon, trademarks retained"
---

Glance at your menu bar to check remaining Codex 5-hour and weekly limits plus reset countdowns without leaving your current app. QuotaBar refreshes every 60 seconds and signs in through the official Codex ChatGPT flow, so you never hand over an API key, password, or browser cookie.

Left-click the icon for the detail panel, right-click for quick actions, or press Option+Cmd+Q to toggle a floating HUD that remembers its screen and position. You can copy an account-free summary, turn on low-quota or reset notifications, and opt in to 30 days of local history with CSV export. If you grant access to your local Codex log folder, it also shows cumulative token counts and a 30-second output rate, though compressed logs need zstd installed separately.

QuotaBar runs only on Apple silicon Macs with macOS 14 or later, with no Intel build. The download unpacks to over 200 MB because it bundles the Apache-2.0 Codex CLI. Releases are ad-hoc signed and not notarized, so Control-click and choose Open on first launch, and verify the SHA-256 file if you want. Updates run inside Settings > About.

The developer says there is no backend, ad SDK, or analytics SDK. Snapshots stay in memory unless you enable local history, which keeps a SHA-256 fingerprint of your email on disk to separate accounts. Official OpenAI and GitHub RSS feeds stay off until you enable them.
