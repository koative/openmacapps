---
name: "QuotaView"
summary: "Shows running AI coding tasks and remaining quota at the top of the screen, with approvals you can answer there."
category: "Developer tools"
tags:
  - notch
  - coding-agents
  - usage-tracking
  - menu-bar
  - claude-code
  - codex
repository: https://github.com/Duoasa/QuotaView
website: https://quotaview.app/
license: "GPL-3.0-only"
licenseUrl: https://github.com/Duoasa/QuotaView/blob/main/LICENSE
download: https://github.com/Duoasa/QuotaView/releases/latest
macos: "14"
arch: both
notarized: true
freeDownload: true
homebrew: duoasa/tap/quotaview-oss
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/Duoasa/QuotaView
  - https://github.com/Duoasa/QuotaView/blob/main/LICENSE
  - https://github.com/Duoasa/QuotaView/releases/tag/v0.9.9-build.6
  - https://quotaview.app/
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/Duoasa/QuotaView/releases/download/v0.9.9-build.6/QuotaView-v0.9.9-build.6.zip
    credit: QuotaView contributors
    license: GPL-3.0-only; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

QuotaView puts your AI coding sessions in a panel at the top of the screen. Each task gets a card with its title, model, token count and state, so you can see which one is working and which is waiting for you.

- Requests from Claude Code, Codex and some other agents can be approved or denied on the card, with the command and folder in view.
- A click takes you back to the original conversation when the app can identify it.
- Quota pages list remaining limits and reset times, plus 30 days of tokens and estimated cost for each agent.
- Codex reset credits are shown with their expiry dates, and a desktop widget covers Codex.

Seventeen agents are supported, but not equally. Several can only be watched, and their approvals stay in the original app. Up to four task cards appear at once.

Two different Mac apps share this name. The open-source edition, version 0.9.9 Build 6, is the one described here. It is free and still gets bug fixes, but no new features or agents. The newer official app is closed source, starts with a 48-hour Pro trial, and sells Pro separately.

To follow a task, QuotaView reads session files on your Mac and adds hooks or plugins to the settings of the agents you switch on. Each integration can be turned off again. The universal build is notarized and runs on macOS 14 or later.
