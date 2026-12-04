---
name: "Autark"
summary: "Runs a team of AI agents on your computer: a manager agent plans, hands tasks to specialists and reports back in chat."
category: "AI"
tags:
  - agents
  - coding-agents
  - local-ai
  - chat
  - cross-platform
repository: "https://github.com/teydra/OpenAutark"
website: "https://openautark.com"
license: "Apache-2.0"
licenseUrl: "https://github.com/teydra/OpenAutark/blob/main/LICENSE.md"
download: "https://github.com/teydra/OpenAutark/releases/latest"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/teydra/OpenAutark"
  - "https://github.com/teydra/OpenAutark/blob/main/LICENSE"
  - "https://github.com/teydra/OpenAutark/blob/main/LICENSE.md"
  - "https://github.com/teydra/OpenAutark/releases/latest"
  - "https://openautark.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/teydra/OpenAutark/blob/main/apps/website/public/img/brand/autark-app-icon-1024.png
    credit: Autark contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Autark runs a small company of AI agents on your own computer. You give a goal to a personal manager agent in a chat window, and it hires specialist agents, hands out tasks, tracks them and reports back. Chats, tasks, team memory and a "My Day" page with your calendar sit in the same app, along with a browser beside the chat.

The agents think through AI access you already have. That can be a Claude Code or Codex subscription, an API key, or a local model server. Your other computers and phones can join as devices, and an Android app and a web app for the iPhone connect to the desktop.

Two security modes decide how far the agents go. Trust AI mode, preselected on first start, lets them work anywhere with your user account's rights, with optional prompts before spending money, publishing or messaging people. Secure mode closes files, shell commands, web access, apps, accounts and payments one switch at a time, and the runtime enforces each switch. The project says Secure mode has had no outside audit yet.

Beyond the AI services you connect, the app contacts GitHub for updates and the developer's own relay so your devices can find each other. It also sends an anonymous usage count with no off switch, and agents can read and publish to a public skill library.

The Mac download is a Universal disk image for Apple silicon and Intel, built with Electron. It is ad hoc signed and not notarized, so the first start needs Open Anyway in Privacy & Security. Windows, Linux and Android builds come from the same release.
