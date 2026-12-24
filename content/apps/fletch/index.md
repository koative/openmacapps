---
name: "Fletch"
summary: "Runs coding agents in sandboxed clones of your repository and chains them into reviewable plan, build and test workflows."
category: "AI"
tags:
  - coding-agents
  - agents
  - git
  - workspaces
repository: https://github.com/fwdai/fletch
website: https://fletch.sh
license: AGPL-3.0
licenseUrl: https://github.com/fwdai/fletch/blob/main/LICENSE
download: https://github.com/fwdai/fletch/releases
macos: "13"
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/fwdai/fletch
  - https://github.com/fwdai/fletch/blob/main/LICENSE
  - https://github.com/fwdai/fletch/releases
  - https://github.com/fwdai/fletch/blob/main/NOTICE
  - https://fletch.sh
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/fwdai/fletch/main/src-tauri/icons/icon.png
    credit: "Alex Chaplinsky and fwdai.org"
    license: "AGPL-3.0 repository asset; Fletch name and icon retained by the project"
---

When you want coding agents without risking your checkout, point Fletch at your repository. Each agent runs in an isolated clone using your existing Claude Code, Codex, Cursor Agent, OpenCode, Pi, or experimental Antigravity CLI.

- Isolate each workspace in a Linux micro-VM or macOS Seatbelt so agents cannot write outside their clone or into your repository's .git folder.
- Chain plan, build, review, and test steps in YAML workflows with loop limits, token budgets, and checkable gates.
- Serve a local symbol and call-graph index via MCP, built in a mirror clone away from your repo.
- Watch live diffs and transcripts, define custom roles, and pull unresolved PR comments into an agent's chat.

Fletch needs macOS 13 or later, `git`, GitHub access, and an agent CLI, and ships as a signed, notarized universal binary. Until the background Linux VM downloads, or for macOS builds and Antigravity, agents run under Seatbelt, which blocks external writes but keeps read and network access.

Code and transcripts stay local with no Fletch server or proxy. The VM routes traffic through a logging proxy that defaults to open unless you choose ask-first or an allow-list. Agents can publish their own branch under your GitHub identity without asking unless you enable "Ask before publishing" in Git settings.
