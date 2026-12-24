---
name: OpenBitFun
summary: A desktop workspace for AI agents with several working modes, remote control from other devices and Mini Apps.
category: AI
tags:
- agents
- coding-agents
- model-providers
- cross-platform
alternativeTo:
- claude-code
repository: https://github.com/openBitFun/OpenBitFun
website: https://openbitfun.com
license: MIT
licenseUrl: https://github.com/openBitFun/OpenBitFun/blob/main/LICENSE
download: https://github.com/openBitFun/OpenBitFun/releases
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
- https://github.com/openBitFun/OpenBitFun
- https://github.com/openBitFun/OpenBitFun/blob/main/LICENSE
- https://github.com/openBitFun/OpenBitFun/releases
- https://openbitfun.com/download
assets:
- path: ./assets/icon.png
  source: https://raw.githubusercontent.com/openBitFun/OpenBitFun/main/assets/brand/exports/openbitfun-app-icon-256.png
  credit: CWing and OpenBitFun contributors
  license: MIT repository asset; OpenBitFun name and logo retained by the project
---

Switch between your laptop, office workstation, and servers in one window, with their files, terminals, and active AI agent sessions close at hand without screen streaming. OpenBitFun pairs a Rust agent runtime with desktop, phone, and browser interfaces, and tasks keep running on your machine after you close the app. Four working modes cover quick iteration, step-by-step plans, multi-agent breakdowns, and building Mini Apps from a prompt. You can connect MCP servers, save Skills, add Hooks, and schedule Routines.

The current release, 2.0.0-preview, is a preview build, and remote control requires version 2.0 on both ends. Connecting devices automatically over OpenBitFun Link requires signing in to an OpenBitFun account on each device. You can also reach remote workspaces over SSH, Docker, or WSL. Desktop and CLI downloads are offered for both Apple silicon and Intel Macs.

OpenBitFun can be used side by side with Claude Code and other tools such as Codex and Cursor, with one-click import of MCP servers, hooks, and sessions. The core code is MIT licensed. You can check runs from a phone, a browser, or WeChat, Feishu, and Telegram. Traffic goes peer-to-peer on a local network, and elsewhere uses hole-punching or a relay that you can self-host. The developer says control traffic is encrypted end to end, sessions and files stay on your own machines, and synced settings exclude secrets.
