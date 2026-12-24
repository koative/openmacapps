---
name: "Pulse"
summary: "A screen-edge rail of rings showing how much of each AI coding service's usage limit you have left."
category: "AI"
tags:
  - coding-agents
  - usage-tracking
  - menu-bar
  - monitoring
repository: https://github.com/qunqin24/Pulse
website: https://github.com/qunqin24/Pulse
license: "Apache-2.0"
licenseUrl: https://github.com/qunqin24/Pulse/blob/main/LICENSE
download: https://github.com/qunqin24/Pulse/releases
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/qunqin24/Pulse
  - https://github.com/qunqin24/Pulse/blob/main/LICENSE
  - https://github.com/qunqin24/Pulse/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/qunqin24/Pulse/main/AppIcon/pulse-icon-1024.png
    credit: "qunqin24 and Pulse contributors"
    license: "Apache-2.0 repository asset; trademarks retained"
---

Dock a slim ring rail along any screen edge to check your remaining AI coding quotas without opening a dashboard. Pulse tracks services such as Claude Code, Codex, GitHub Copilot, Antigravity, Kiro, DeepSeek, and Kimi Code. Each ring shifts color as usage climbs, and pointing at it shows every limit, its reset time, and a burn-rate forecast. The rail folds to a sliver when idle, or you can keep it in the menu bar.

It also estimates token spend from local client records, checks provider status pages, and builds usage recaps. You can set custom alerts, add multiple accounts per provider, write extensions, or run `Pulse --json` in scripts. Every service starts unchecked on first launch, so credentials are read only after you click Done.

Pulse requires macOS 14 or newer on Apple silicon or Intel Macs. Builds are not signed or notarized, so macOS blocks the first launch. Approve it in Privacy & Security or run `xattr -cr /Applications/Pulse.app`. Sparkle updates may trigger another browser keychain prompt.

There is no Pulse account or server. Your Mac contacts only the services you enable, their status pages, models.dev for prices, ExchangeRate-API for non-dollar currencies, and GitHub/Sparkle for updates. The developer says keys stay encrypted locally and usage records never leave your Mac.
