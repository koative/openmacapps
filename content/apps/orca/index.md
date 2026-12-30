---
name: Orca
summary: Runs several AI coding agents side by side, each in its own git worktree, with terminals and review tools.
category: AI
tags:
- coding-agents
- git
- terminal
- agents
alternativeTo:
- conductor
repository: https://github.com/stablyai/orca
website: https://orca.dev
license: MIT
licenseUrl: https://github.com/stablyai/orca/blob/main/LICENSE
download: https://github.com/stablyai/orca/releases
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: '2026-12-24'
icon: ./assets/icon.png
sources:
- https://github.com/stablyai/orca
- https://github.com/stablyai/orca/blob/main/LICENSE
- https://github.com/stablyai/orca/releases
- https://orca.dev/download
- https://orca.dev/docs/install
- https://orca.dev/docs/telemetry
- https://orca.dev/docs/bots
- https://orca.dev/docs/bots/security
- https://orca.dev/docs/ways-to-run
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

Open a repository in Orca, type a task, and hand it to Claude Code, Codex, OpenCode or another command-line agent. Each one works in its own git worktree, so several attempts can run side by side without touching each other's files. You compare the diffs, leave notes on changed lines, send them back to the agent and merge the result you want.

- Split panes hold agents, terminals, a browser and diffs.
- GitHub, Linear and Jira tasks appear in one list, and each can start its own workspace.
- One agent can split a large job among worker agents and collect their results.
- Agents can run on an SSH host, a paired Orca server or a cloud VM from your own provider.
- A companion app for iOS and Android tells you when an agent needs a reply. Conductor's phone app is for iOS only.

Bots are named assistants that take jobs from a chat or a schedule, using your own agent sign-in. Reaching one from Slack, GitHub or Linear requires an Orca account, and those requests pass through Orca Cloud.

You bring the agents, so their plans and usage limits still apply. Whatever an agent reads goes to its model provider. Orca also collects pseudonymous usage telemetry, which the developer says excludes prompts and file contents. Turn it off under Settings, then Privacy.

There are separate Mac downloads for Apple silicon and Intel, and the project's Homebrew tap offers the same app.
