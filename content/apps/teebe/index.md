---
name: "teebe"
summary: "Lists every git worktree across your repositories in one window, with live views of the coding agents working in each."
category: "Developer tools"
tags:
  - git
  - coding-agents
  - workspaces
repository: https://github.com/klein-t/teebe
website: https://teebe.io
license: "GPL-3.0-or-later"
licenseUrl: https://github.com/klein-t/teebe/blob/dev/LICENSE
download: https://github.com/klein-t/teebe/releases
arch: apple-silicon
macos: "14"
notarized: false
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/klein-t/teebe
  - https://github.com/klein-t/teebe/blob/dev/LICENSE
  - https://github.com/klein-t/teebe/releases/tag/v0.8.1
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/klein-t/teebe/dev/Sources/Teebe/Resources/teebe-logo.png
    credit: "klein-t"
    license: "GPL-3.0-or-later repository asset; trademarks retained"
---

If you run several AI coding agents in parallel across git worktrees, teebe gathers every worktree from every repository into one window. You can track changes live without leaving your terminal workflow.

Each worktree shows one status mark: an agent working, uncommitted changes, unmerged commits, or a branch safe to delete. Background fetches and squash-merge detection keep that status current. You see when Claude Code or Codex is working or waiting, with optional notifications when a turn ends. Files badge live as any agent or tool edits them, including Cursor.

Press Space to peek a unified or side-by-side diff, Return to open a file in your editor, or Command+Shift+C to copy @-refs for prompts. You can create new worktrees, remove merged ones after confirmation with orphaned commits kept in a hidden backup, and jump to active agents from the menu bar.

The app does not start agents, edit code, rebase, or resolve conflicts. It requires macOS 14 or newer on Apple silicon. Downloaded builds are not notarized yet, so macOS may block the first launch; Homebrew skips that step, and Sparkle handles updates. State lives in Application Support, and teebe never writes into your repositories. It uses GPL-3.0-or-later with an optional commercial license.
