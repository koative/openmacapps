---
name: "kwant"
summary: "Runs a team of AI bots on your Mac that pass work to each other, ask before risky steps and verify results themselves."
category: "AI"
tags:
  - agents
  - coding-agents
  - automation
  - self-hosted
  - menu-bar
repository: "https://github.com/alexsergivan/kwant"
website: "https://kwant.si"
license: "AGPL-3.0"
licenseUrl: "https://github.com/alexsergivan/kwant/blob/main/LICENSE"
download: "https://github.com/alexsergivan/kwant/releases/latest"
macos: "11"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/alexsergivan/kwant"
  - "https://github.com/alexsergivan/kwant/blob/main/LICENSE"
  - "https://github.com/alexsergivan/kwant/releases/tag/mac-v0.10.9"
  - "https://kwant.si"
assets:
  - path: ./assets/icon.png
    source: https://github.com/alexsergivan/kwant/blob/main/apps/mac/icons/icon.icns
    credit: kwant contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

kwant gives you a group of AI bots that share chat channels and pass work to one another with an @mention. Each bot has its own role, voice and model, and a lead bot runs short discussions and posts one summary. In a channel, kwant routes each message to the bot that fits and says why.

The bots run on accounts you already have: Claude, Codex or Grok CLI logins, Anthropic, OpenAI or xAI API keys, or your own compatible server. When one account runs out of usage, the turn moves to the next in your priority list.

- A Mission board turns work into cards, and a card reads Verified only after kwant runs a check itself, such as a test.
- By default only risky steps, like `git push`, network calls or edits outside a bot's folder, stop for your approval; payments always ask.
- Routines run on a schedule, and an Inbox collects what is waiting on you, what finished and what failed.
- Spaces keep work, side projects and home apart, each with its own bots, accounts and approval rules.

Version 0.10.9 of the Mac app needs macOS 11 or later and is a Universal build for Apple silicon and Intel. It runs its own kwant server on the Mac at a local address and stays in the menu bar when you close the window. The same Rust binary can also run on a Linux server or in Docker for access from a phone over HTTPS.

There is no sign-up. The developer says kwant sends no telemetry, and messages go only to the AI providers you add. On first start it downloads Python packages and a model for its Laya model router, which you can turn off. The Mac build is ad-hoc signed and not notarized, so the first launch needs Open Anyway in Privacy and Security settings.
