---
name: "Agent Orchestrator"
summary: "Runs a fleet of coding agents in separate git worktrees and steers their pull requests through CI and review."
category: "Developer tools"
tags:
  - coding-agents
  - agents
  - worktrees
  - git
  - github
  - cross-platform
repository: "https://github.com/OrchestratorInc/agent-orchestrator"
website: "https://orchestrator.inc"
license: "Apache-2.0"
licenseUrl: "https://github.com/OrchestratorInc/agent-orchestrator/blob/main/LICENSE"
download: "https://github.com/OrchestratorInc/agent-orchestrator/releases/latest"
macos: "13"
arch: both
notarized: true
homebrew: "agent-orchestrator"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/OrchestratorInc/agent-orchestrator"
  - "https://github.com/OrchestratorInc/agent-orchestrator/blob/main/LICENSE"
  - "https://github.com/OrchestratorInc/agent-orchestrator/releases/tag/v0.15.9"
  - "https://orchestrator.inc"
  - "https://github.com/OrchestratorInc/agent-orchestrator/blob/main/docs/telemetry.md"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Agent Orchestrator showing a board of coding agent tasks in Building, Validating, In review and Ready columns."
    source: "https://github.com/OrchestratorInc/agent-orchestrator/blob/3abbb4e92c12a6ca8dd118243c3d54057c1dbf28/docs/assets/readme/hero.png"
    credit: "Agent Orchestrator contributors"
assets:
  - path: ./assets/icon.png
    source: https://github.com/OrchestratorInc/agent-orchestrator/blob/main/frontend/assets/icon.icns
    credit: "Agent Orchestrator contributors"
    license: "Apache-2.0; upstream app icon, trademarks retained"
  - path: ./assets/screenshot.webp
    source: "https://github.com/OrchestratorInc/agent-orchestrator/blob/3abbb4e92c12a6ca8dd118243c3d54057c1dbf28/docs/assets/readme/hero.png"
    credit: "Agent Orchestrator contributors"
    license: "Apache-2.0 (repository license); upstream README screenshot, trademarks retained"
icon: ./assets/icon.png
---

Agent Orchestrator splits a coding job across several AI agents and follows them until their pull requests merge. You tell a project's main agent what to build. It plans the work, starts a worker for each piece in its own git worktree, and comes back only when something needs your decision.

Sessions sort themselves into lanes on one board, by the agent's state, its pull request, CI and reviews. When a check fails, a reviewer leaves comments or a merge conflicts, the problem goes back to the worker that owns the branch. An optional reviewer agent can read each pull request before you do.

- Workers can be Claude Code, Codex, Cursor, opencode, Aider, GitHub Copilot and other agent CLIs you already have.
- Each session has its own chat, extra terminals, a file view and a browser for trying the app being built.
- You can change the agent, model or reasoning effort in the middle of a session.
- A Linux VM can act as a remote host, reached from the desktop and phone apps once both sign in to the same account.

The app runs its background daemon itself, and the Homebrew cask also puts an `ao` command on your PATH. Usage telemetry is on by default and includes an installation ID and your GitHub username; Settings > General > Privacy turns it off. Version 0.15.9 comes as separate Apple silicon and Intel builds, both notarized, for macOS 13 or later.
