---
name: "Heres"
summary: "Shows a Git repository's history, diffs and worktrees, and lets you review a coding agent's changes with comments."
category: "Developer tools"
tags:
  - git
  - git-client
  - worktrees
  - coding-agents
  - code-review
  - claude-code
  - mcp
repository: "https://github.com/trenchrun/heres"
website: "https://heres.dev"
license: "MIT"
licenseUrl: "https://github.com/trenchrun/heres/blob/main/LICENSE"
download: "https://github.com/trenchrun/heres/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "trenchrun/tap/heres"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/trenchrun/heres"
  - "https://github.com/trenchrun/heres/blob/main/LICENSE"
  - "https://github.com/trenchrun/heres/releases/tag/v0.3.1"
  - "https://heres.dev"
  - "https://github.com/trenchrun/heres/blob/main/docs/cli.md"
  - "https://github.com/trenchrun/heres/blob/main/docs/claude-code.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/trenchrun/heres/blob/main/resources/AppIcon.icns
    credit: Heres contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Heres opens a Git repository and draws its commit graph, with a lane for each branch and word-level diffs for each commit. Uncommitted changes sit at the top and refresh as files change on disk.

It is made for the moment when several coding agents work in the same project. An overview lists every worktree, how far each is ahead or behind, and which of them touch the same files. Commits written by an agent carry an icon, and you can filter the log to show only those.

Reviewing goes both ways. An agent can attach notes that walk you through its changes, and you can write comments on the diff that the agent answers one by one. Claude Code connects through a plugin, and other tools through an MCP server.

Heres reads far more than it writes. The actions that change something are:

- Fetch, Pull and Download
- switching to a branch or creating one
- removing worktrees or cleaning up merged ones

There is no commit or staging command, so you still commit in a terminal, an editor or through the agent. The app contacts a remote only through Git: when you ask, and once when a repository's window opens.

The Homebrew install adds a `heres` command that opens the current folder. With the disk image you link it yourself. Heres requires Git 2.36 or later and an Apple silicon Mac with macOS 14 or later. Apple has notarized the app, and it has no accounts and no telemetry.
