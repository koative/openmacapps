---
name: Token Island
summary: Shows the tokens and estimated cost of your coding agents in the MacBook notch, by day, model and project.
category: AI
tags:
  - notch
  - usage-tracking
  - coding-agents
  - claude
  - codex
repository: https://github.com/Leonezz/token-island
website: https://tokens.zhuwenq.cc/
license: MIT
licenseUrl: https://github.com/Leonezz/token-island/blob/main/LICENSE
download: https://github.com/Leonezz/token-island/releases/latest
freeDownload: true
macos: '13'
arch: both
notarized: true
featured: false
added: '2026-12-26'
verified: '2026-12-26'
sources:
  - https://github.com/Leonezz/token-island
  - https://github.com/Leonezz/token-island/blob/bea39d669f5ae2e9613291758a6e669b33899e0b/README.md
  - https://github.com/Leonezz/token-island/blob/bea39d669f5ae2e9613291758a6e669b33899e0b/apps/collector/src/server.ts
  - https://github.com/Leonezz/token-island/blob/main/LICENSE
  - https://github.com/Leonezz/token-island/releases/tag/v0.5.11
  - https://tokens.zhuwenq.cc/
assets:
  - path: ./assets/icon.png
    source: https://github.com/Leonezz/token-island/blob/bea39d669f5ae2e9613291758a6e669b33899e0b/docs/images/app-icon.png
    credit: Token Island contributors
    license: MIT; upstream app icon, trademarks retained
  - path: ./assets/island.png
    source: https://github.com/Leonezz/token-island/blob/bea39d669f5ae2e9613291758a6e669b33899e0b/docs/images/island-expanded.png
    credit: Token Island contributors
    license: MIT
screenshots:
  - src: ./assets/island.png
    alt: The open Token Island panel with sample data, showing today's tokens, a 14-day chart and the top models and projects.
    source: https://github.com/Leonezz/token-island/blob/bea39d669f5ae2e9613291758a6e669b33899e0b/docs/images/island-expanded.png
    credit: Token Island contributors
icon: ./assets/icon.png
---

Move the pointer to the MacBook notch and Token Island opens with the tokens your coding agents used today and an estimated cost. Click a day in the 14-day chart to see which models, agents and projects made up its total.

The numbers come from the logs that Claude Code, Codex, OpenCode, DeepSeek Harness and Google Antigravity already keep on your Mac. A record found in several folders is counted once. Costs are worked out from published token prices, so they won't match the bill for a subscription.

You need Node.js 22.5 or later, because a small background collector written in JavaScript reads the logs. Session logs and code paths stay on your Mac, and nothing here requires an account.

Signing in with GitHub is optional and changes that. Daily totals, with the names of your models and projects, are then uploaded to the developer's server or to one you host, where they feed badges and charts for a GitHub README. New profiles are public. If a project name is confidential, switch the profile to Private in Preferences or stay signed out.

The collector also serves a dashboard at `127.0.0.1:47118`. In version 0.5.11 it answers requests from any web page, so a site open in your browser may be able to read your totals and project names.

The app is a universal build for macOS 13 or later, signed and notarized, and checks GitHub for updates every four hours.
