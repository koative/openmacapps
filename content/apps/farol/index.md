---
name: "Farol"
summary: "A terminal built on libghostty for running several coding agents side by side and seeing which needs attention."
category: "Developer tools"
tags:
  - terminal
  - coding-agents
  - git
  - workspaces
  - terminal-emulator
repository: https://github.com/snowztech/farol
website: https://farol.sh
license: "MIT"
licenseUrl: https://github.com/snowztech/farol/blob/main/LICENSE
download: https://github.com/snowztech/farol/releases/latest
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/snowztech/farol
  - https://github.com/snowztech/farol/blob/main/LICENSE
  - https://github.com/snowztech/farol/releases/latest
  - https://github.com/snowztech/farol/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/snowztech/farol/main/assets/Farol.icns
    credit: "Lucas Neves Pereira (Farol)"
    license: "MIT; upstream project asset, trademarks retained"
---

Run several coding agents side by side, each in its own session, and see at a glance which one is working, waiting for approval, or done. Farol builds on libghostty and reads your existing Ghostty config. The developer notes it is early software with rough edges.

- Press ⇧⌘N to start Claude Code or Codex in a fresh Git worktree, optionally seeded from Jira tickets, Linear issues, or GitHub issues across multiple repositories.
- Connect Claude Code or Codex in Settings to install hooks with backups, connect OpenCode or Pi to add a plugin file, or report state via `farol status`.
- Open files beside the terminal with ⇧⌘E, send selected lines to an agent with ⇧⌘L, review diffs with ⌥⌘R, and resolve merge conflicts in three columns with ⌥⌘M.
- Monitor agents from the menu bar, a screen-edge status panel, or a VPS over SSH, where Farol installs `farol-host` and opens agents in tmux.
- Hide background sessions so they keep running without rendering or spending GPU time.

Farol requires an Apple silicon Mac with macOS 14 or later. Signed and notarized releases avoid Gatekeeper warnings, and the app can also be installed via Homebrew.

For mobile monitoring, Farol for iPhone connects with end-to-end encryption. Notifications and Live Activities route through a relay that stops sending them when you remove a phone, and Farol never holds the phone's notification tokens.
