---
name: "Novadeck"
summary: "Runs several coding agent CLIs side by side in real terminals, with one inbox for their questions and a worktree each."
category: "Developer tools"
tags:
  - coding-agents
  - agents
  - terminal
  - worktrees
  - git
repository: "https://github.com/novadeck-org/novadeck"
website: "https://novadeck.dev"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/novadeck-org/novadeck/blob/main/LICENSE"
download: "https://github.com/novadeck-org/novadeck/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/novadeck-org/novadeck"
  - "https://github.com/novadeck-org/novadeck/blob/main/LICENSE"
  - "https://github.com/novadeck-org/novadeck/releases/tag/v1.17.1"
  - "https://novadeck.dev"
  - "https://novadeck.dev/privacy"
assets:
  - path: ./assets/icon.png
    source: https://github.com/novadeck-org/novadeck/blob/main/apps/desktop/resources/icon.png
    credit: "Novadeck contributors"
    license: "GPL-3.0-or-later; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Novadeck runs the coding agent CLIs you already use, such as Claude Code, Codex, Antigravity, OpenCode and Pi, in real terminals inside one window. Each runs on your own accounts. Every terminal shows whether its agent is working, asking, failed or done, so you can see which one wants you without opening it. Focus shows one agent, Canvas shows all of them, and Grid tiles them.

Permission prompts, plans and questions from every agent land in an Inbox, where most take one click to answer. Agents can also message each other by handle. One agent can start its own teammates and lead them, answering their questions before they reach you.

- Each agent works in its own git worktree, so they do not edit over each other or your checkout.
- The Worktrees panel shows each branch's pull request, its checks and who is on it, and cleans up after the merge.
- The Files panel shows every agent's changes in one live tree, marked with who is touching each file.
- Pages, diffs, images, PDFs, CSV files and 3D models an agent produces open beside its terminal.

There is no sign-up, and the project's privacy page says there is no telemetry. Version 1.17.1 is a universal build for macOS 13 or later and is notarized.
