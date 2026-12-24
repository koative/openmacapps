---
name: Warp
summary: A modern terminal that doubles as a workspace for running and reviewing AI coding agents.
category: Developer tools
tags:
  - terminal
  - coding-agents
  - cross-platform
  - terminal-emulator
alternativeTo:
  - claude-code
  - terminal
repository: https://github.com/warpdotdev/warp
website: https://www.warp.dev
license: AGPL-3.0-only AND MIT
licenseUrl: https://github.com/warpdotdev/warp/blob/master/LICENSE-AGPL
download: https://www.warp.dev/download
freeDownload: true
featured: false
added: '2026-10-17'
verified: '2026-10-17'
icon: ./assets/icon.png
sources:
  - https://github.com/warpdotdev/warp
  - https://github.com/warpdotdev/warp/blob/master/LICENSE-AGPL
  - https://github.com/warpdotdev/warp/blob/master/LICENSE-MIT
  - https://www.warp.dev/blog/warp-is-now-open-source
  - https://www.warp.dev/download
  - https://formulae.brew.sh/cask/warp
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Warp window with an agent running tasks on the left and a code diff review panel on the right."
    source: "https://github.com/user-attachments/assets/9976b2da-2edd-4604-a36c-8fd53719c6d4"
    credit: "Warp contributors"
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/warpdotdev/warp/master/app/channels/stable/icon/no-padding/256x256.png
    credit: Denver Technologies, Inc. (Warp)
    license: Warp name and logo are trademarks of Denver Technologies, Inc.; not covered by the code licenses
  - path: ./assets/screenshot.webp
    source: "https://github.com/user-attachments/assets/9976b2da-2edd-4604-a36c-8fd53719c6d4"
    credit: "Warp contributors"
    license: "AGPL-3.0-only AND MIT (repository license); upstream README screenshot, trademarks retained"
---

Warp is a terminal built around blocks: each command and its output form a unit you can select, copy, share or search, and input is edited like text in an editor rather than a single shell line. On top of that it adds a file tree, diff views and a panel for running Warp's own agent or third-party command-line agents side by side.

The client moved to an open-source repository in April 2026; its UI framework crates are MIT and the rest is AGPL-3.0. Signing in is optional, but hosted features such as Warp's AI models and Drive sync run on the company's servers. Install the signed build from warp.dev or the official Homebrew cask; self-compiled copies run as a separate `warp-oss` app without auto-updates.
