---
name: "Krill"
summary: "Runs Claude Code, Codex, Cursor and other command-line agents side by side, each in its own git worktree and lasting terminal."
category: "Developer tools"
tags:
  - coding-agents
  - worktrees
  - terminal
  - git
  - agents
  - cross-platform
repository: "https://github.com/craftowen/krill"
website: "https://krill.page/en"
license: "Apache-2.0"
licenseUrl: "https://github.com/craftowen/krill/blob/main/LICENSE"
download: "https://github.com/craftowen/krill/releases/latest"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/craftowen/krill"
  - "https://github.com/craftowen/krill/blob/main/LICENSE"
  - "https://github.com/craftowen/krill/releases/tag/v0.4.18"
  - "https://krill.page/en"
assets:
  - path: ./assets/icon.png
    source: https://github.com/craftowen/krill/blob/main/packaging/macos/AppIcon.icns
    credit: Krill contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Krill gives each coding agent its own lane. You create a task from the sidebar, Krill makes a git worktree and a terminal for it, and Claude Code, Codex, Antigravity, Cursor or OpenCode runs there. Several tasks run in parallel without stepping on each other's files.

The agent's session opens as a chat beside the terminal. You can send a follow-up while it is still working, change the model or reasoning effort, or press Escape to stop a turn. When one account hits its usage limit, a banner switches to another. Five review tabs show the changes, files, search results, checks and history of each worktree.

Sessions are held by a background process, so quitting or updating the app does not stop the agents, and reopening it replays their scrollback. Bots are agents you leave running with a folder and a role. They survive a reboot and say why they are waiting. A phone web app, paired by QR code over an encrypted relay or Tailscale, follows them away from the desk. A `krill` command-line tool drives the same features.

Krill is written in Rust with no Electron or web view. The macOS build is for Apple silicon only and is ad-hoc signed, not notarized. Usage metrics such as launches and version are sent by default; `krill telemetry disable` turns them off.
