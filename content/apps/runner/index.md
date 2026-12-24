---
name: "Runner"
summary: "Runs Claude Code, Codex, and other coding-agent CLIs together on shared missions, each in its own real terminal."
category: "Developer tools"
tags:
  - coding-agents
  - terminal
  - agents
repository: https://github.com/yicheng47/runner
website: https://runnersh.dev
license: "MIT"
licenseUrl: https://github.com/yicheng47/runner/blob/main/LICENSE
download: https://github.com/yicheng47/runner/releases
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/yicheng47/runner
  - https://github.com/yicheng47/runner/blob/main/LICENSE
  - https://github.com/yicheng47/runner/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/yicheng47/runner/main/assets/icon.png
    credit: "Yicheng Wang and Runner contributors"
    license: "MIT repository asset; trademarks retained"
---

Split a workspace into real terminal panes so Claude Code, Codex, Antigravity CLI, and pi can work on one mission together. Each agent keeps its own CLI and keyboard shortcuts while sharing a mission feed where roles hand off work and ask questions.

Runner does not include or sign in to coding agents for you; it detects CLIs already installed on your Mac at first launch. First-tier testing covers Claude Code, Codex, Antigravity CLI, and pi, while Copilot CLI, Cursor, OpenCode v2, Grok Build, and opt-in TRAE CLI rely on community support.

Save reusable roles with custom prompts, agents, and models, then assemble them into crews with shared instructions for missions, including ones started from a chat. Built with Rust, GPUI, and libghostty-vt, the desktop app lets you browse project files, preview Markdown, review Git diffs, and manage MCP servers and skills from Settings. Choose Keep running when quitting so `runnerd` holds sessions live, and automate chats or remote nodes through the `runner` CLI with `--json`.

Separate macOS downloads exist for Apple silicon and Intel. Session history stays on your Mac. Direct connections from paired computers or the open-source mobile apps work over your local network or Tailscale with a one-time QR code, end-to-end encryption, and no Runner account. An optional hosted relay adds cloud discovery, a fallback when direct connections fail, and iPhone push notifications; it is in invite-only private beta in mainland China.
