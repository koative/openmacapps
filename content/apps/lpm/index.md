---
name: "lpm"
summary: "Starts a project's dev services with one click and runs Claude Code, Codex and other agents in terminals beside them."
category: "Developer tools"
tags: ["coding-agents", "terminal", "worktrees", "processes", "cross-platform"]
repository: "https://github.com/gug007/lpm"
website: "https://lpm.cx"
license: "MIT"
licenseUrl: "https://github.com/gug007/lpm/blob/main/LICENSE"
download: "https://github.com/gug007/lpm/releases/latest"
macos: "10.15"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/gug007/lpm"
  - "https://github.com/gug007/lpm/blob/main/LICENSE"
  - "https://github.com/gug007/lpm/releases/tag/v0.7.75"
  - "https://lpm.cx"
assets:
  - path: ./assets/icon.png
    source: https://github.com/gug007/lpm/releases/download/v0.7.75/lpm-desktop-macos-arm64.dmg
    credit: lpm contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

lpm gathers the dev servers and AI coding agents for your projects into one window. Add a project by picking its folder or cloning a repository, and lpm looks for the services it runs: Node, Python, Ruby, Go, Rust, PHP, Java and .NET apps, or a Docker Compose file. One click then starts them all, each with live terminal output.

Agents such as Claude Code and Codex run in the built-in terminal, split side by side with the services if you like. Duplicating a project gives an agent its own copy to work in, so two agents on the same codebase do not overwrite each other. A marker shows which agent is waiting for you.

- Profiles start only the services you need for a task.
- Actions put tests, migrations or deploys behind a button.
- Switching projects leaves the running ones going.
- A `lpm` command, installed from Settings, starts and stops projects from a shell.

Services run directly on the Mac without Docker unless the project uses it. A companion phone app, lpm Link, pairs with the Mac to start services and talk to agents away from the desk.

The Mac app comes as separate Apple silicon and Intel disk images, signed with a Developer ID and notarized. The bundle lists macOS 10.15 as its minimum. Windows and Linux builds are in beta.
