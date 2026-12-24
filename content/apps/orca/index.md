---
name: Orca
summary: Run several AI coding agents side by side, each in its own git worktree, with terminals and review tools.
category: AI
tags:
- coding-agents
- git
- terminal
- agents
repository: https://github.com/stablyai/orca
website: https://www.onorca.dev
license: MIT
licenseUrl: https://github.com/stablyai/orca/blob/main/LICENSE
download: https://github.com/stablyai/orca/releases
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: '2026-10-17'
icon: ./assets/icon.png
sources:
- https://github.com/stablyai/orca
- https://github.com/stablyai/orca/blob/main/LICENSE
- https://github.com/stablyai/orca/releases
- https://onorca.dev/download
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Orca window with a list of bots on the left, a chat about a checkout bug in the middle and an issue panel on the right."
    source: "https://github.com/stablyai/orca/blob/c6c8a7e0fe87bff4a6f78fb23d2700db3d402b70/docs/assets/readme-features/bots.poster.jpg"
    credit: "Orca contributors"
assets:
- path: ./assets/icon.png
  source: https://raw.githubusercontent.com/stablyai/orca/main/resources/build/icon.png
  credit: Lovecast Inc. and Orca contributors
  license: MIT repository asset; Orca name and logo retained by Lovecast Inc.
- path: ./assets/screenshot.webp
  source: "https://github.com/stablyai/orca/blob/c6c8a7e0fe87bff4a6f78fb23d2700db3d402b70/docs/assets/readme-features/bots.poster.jpg"
  credit: "Orca contributors"
  license: "MIT (repository license); upstream README screenshot, trademarks retained"
---

Orca is a desktop workspace for supervising terminal-based coding agents such as Claude Code, Codex and OpenCode. Each agent gets an isolated git worktree, so one prompt can be sent to several agents and the results compared before merging the best one. Split terminals, diff annotation that feeds comments back to the agent, and GitHub and Linear browsing keep review in the same window.

Agents can also run on a remote machine over SSH, and a companion mobile app can follow and nudge them. macOS builds for Apple silicon and Intel are published on GitHub releases and linked from the official site.
