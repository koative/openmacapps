---
name: "Seahelm"
summary: "Runs coding agents across git worktrees in split panes with Ghostty rendering and status tracking."
category: "Developer tools"
tags:
  - coding-agents
  - terminal
  - git-worktrees
  - ghostty
repository: "https://github.com/BetaYao/seahelm"
website: "https://www.seahelm.dev"
license: "MIT"
licenseUrl: "https://github.com/BetaYao/seahelm/blob/main/LICENSE"
download: "https://github.com/BetaYao/seahelm/releases/latest"
macos: "14"
arch: both
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/BetaYao/seahelm"
  - "https://github.com/BetaYao/seahelm/blob/main/LICENSE"
  - "https://github.com/BetaYao/seahelm/releases/latest"
  - "https://www.seahelm.dev"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/BetaYao/seahelm/main/Assets.xcassets/AppIcon.appiconset/icon_1024x1024.png"
    credit: "Seahelm Contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Run several coding agents across git worktrees in one window, with a tab per worktree and split panes inside each tab. Each pane runs on the Ghostty engine inside its own seahelmd daemon. Quit the app and agents keep working. After a reboot, agents resume their conversations.

A status pill called the Island stays quiet at the edge of the screen until a worktree is running, waiting, or broken. Blocked agents send system notifications, and you can reply from your phone over iMessage, while a side panel adds a file tree, code editor, Markdown preview, and git diff review.

- Native event hooks and clickable suggestion cards work with Claude Code and Codex; opencode uses a plugin, and other agents rely on screen scanning.
- When a Claude Code agent creates a worktree and starts working there, its conversation forks into a new pane on that worktree.
- A control CLI lets scripts and agents list, read, split, or run commands in panes and wait for status changes.
- In-app summaries track Claude and Codex token and quota usage.

Seahelm requires macOS 14.0 or later, with Apple silicon and Intel zips on GitHub Releases. Builds are notarized only when repository signing secrets are set; otherwise macOS requires clearing the quarantine flag on first launch. The developer says nearly every line was written by coding agents and not reviewed diff by diff.
