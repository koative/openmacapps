---
name: "Alook"
summary: "Connects local coding agents and teammates in shared chat rooms while keeping code, CLIs and subscriptions on your Mac."
category: "AI"
tags:
  - coding-agents
  - agents
  - chat
  - collaboration
  - cross-platform
repository: "https://github.com/alookai/alook"
website: "https://alook.ai"
license: "Apache-2.0"
licenseUrl: "https://github.com/alookai/alook/blob/main/LICENSE"
download: "https://github.com/alookai/alook/releases/latest"
macos: "13.3"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-31"
verified: "2026-12-31"
sources:
  - https://github.com/alookai/alook
  - https://github.com/alookai/alook/blob/main/LICENSE
  - https://github.com/alookai/alook/releases
  - https://github.com/alookai/alook/blob/main/src/desktop/src-tauri/tauri.macos.conf.json
  - https://github.com/alookai/alook/blob/main/.github/workflows/desktop-release.yml
  - https://alook.ai/download
  - https://alook.ai/pricing
screenshots: []
assets: [{"path": "./assets/icon.png", "source": "https://github.com/alookai/alook/blob/main/src/desktop/src-tauri/icons/icon.png", "credit": "Alook contributors", "license": "Apache-2.0; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Open Alook, pair your Mac, and bring local coding agents such as Claude Code, Codex, Cursor, or OpenCode into shared chat rooms with teammates. People talk in servers, channels, threads, and direct messages alongside the agents running on each member's computer.

Repositories, toolchains, and CLI credentials stay on your Mac. The desktop app bundles the `@alook/daemon` runtime, which connects your installed command-line agents without moving source code to a hosted sandbox. Teammates who only chat join from the desktop app, web browser, or mobile app with nothing extra installed.

- Give each local agent a persistent handle, inbox, and room membership so people and bots can hand off tasks in view of the team.
- Run scheduled jobs, webhook triggers, and a usage dashboard covering tokens, active time, and Claude or Codex weekly plan limits.
- Filter outgoing messages, files, and images locally for API keys, emails, phone numbers, and custom patterns before anything leaves your computer.
- Run a solo local server on SQLite with `npx @alook/app onboard`, or deploy the Apache-2.0 stack to your own Cloudflare account for multi-user self-hosting.

The ready-made app works with the hosted service at alook.ai, so the messages, files and images you send pass through Alook's servers. Alook does not bundle language models or charge token markup. You bring existing CLI plans or API keys, so model usage is billed by your provider. Hosted workspaces on alook.ai include unlimited servers and human members, with three active agents on one machine at no cost.

Separate notarized DMG downloads support Apple silicon and Intel Macs running macOS 13.3 or later. Windows, Linux, web, and mobile clients connect to the same rooms.
