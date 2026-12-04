---
name: "Solenta"
summary: "Runs Claude Code, Codex, Cursor and other coding agents in parallel threads, each in its own git worktree, with a shared memory."
category: "Developer tools"
tags:
  - coding-agents
  - ai-agent
  - git
  - claude-code
  - cross-platform
repository: "https://github.com/currentbits/solenta"
website: "https://solenta.app"
license: "MIT"
licenseUrl: "https://github.com/currentbits/solenta/blob/main/LICENSE"
download: "https://github.com/currentbits/solenta/releases/latest"
arch: apple-silicon
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/currentbits/solenta"
  - "https://github.com/currentbits/solenta/blob/main/LICENSE"
  - "https://github.com/currentbits/solenta/releases/tag/v0.30.0"
  - "https://solenta.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/currentbits/solenta/blob/main/assets/Solenta.icns
    credit: Solenta contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Solenta runs several coding agents at once from one window. You start a thread, pick Claude Code, Codex, Cursor, Kimi Code, Grok or OpenCode, and the agent works in its own git worktree so threads do not collide. The agents themselves are not included: install and sign in to at least one command-line tool first, and Solenta finds it on your PATH.

Its main idea is a shared memory. A local server, backed by SQLite on disk, is injected into every session, so a new thread starts with what earlier ones learned or ruled out. Entries record which agent wrote them and cite files, threads or commits, and citations that no longer match the worktree are dropped.

- Git sits in a centre pane, with a next-step button from commit through push, pull request, checks and merge, plus live CI badges.
- A terminal pane in the thread's worktree and an embedded browser pointed at your dev server, which agents can drive.
- A planboard built from GitHub or GitLab issues that can dispatch work to agents.
- A thread counts as done only when its verify command passes.
- Skills, MCP servers and packages an agent tries to install are scanned first.

There is no Solenta account or cloud, and stored provider keys are encrypted. The app is built on Electron and also runs on Windows and Linux.

The Mac build is a zip for Apple silicon and updates itself in place. Version 0.30.0 came out in November 2026.
