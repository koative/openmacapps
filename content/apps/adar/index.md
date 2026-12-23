---
name: "Adar"
summary: "Shows a Git repository as a commit graph, with staging, pull request reviews and terminals for coding agents."
category: "Developer tools"
tags:
  - git-client
  - git
  - worktrees
  - coding-agents
  - terminal
  - cross-platform
alternativeTo:
  - gitkraken
  - fork
  - tower
  - sourcetree
repository: "https://github.com/mikelgarciaurbina/adar"
website: "https://adargit.com"
license: "MIT"
licenseUrl: "https://github.com/mikelgarciaurbina/adar/blob/main/LICENSE"
download: "https://github.com/mikelgarciaurbina/adar/releases/latest"
freeDownload: true
macos: "13"
arch: apple-silicon
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/mikelgarciaurbina/adar"
  - "https://github.com/mikelgarciaurbina/adar/blob/main/LICENSE"
  - "https://github.com/mikelgarciaurbina/adar/releases/tag/v0.38.0"
  - "https://adargit.com"
  - "https://adargit.com/pricing"
assets:
  - path: ./assets/icon.png
    source: https://github.com/mikelgarciaurbina/adar/blob/main/build/icon.icns
    credit: Adar contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Adar draws your repository as a graph of colored lanes and puts the everyday Git work around it. Stage a file, a hunk or a single line, write the message and commit. Drag one branch onto another to merge, rebase or push.

- Interactive rebase is a list you reorder, squash and reword by hand.
- A three-pane tool settles merge conflicts.
- Pull requests from GitHub, GitLab, Bitbucket and Azure DevOps share one inbox, with threads and viewed marks.
- Most Git actions can be undone, and commits lost to a reset can be recovered from the reflog.
- Worktrees open in their own tabs.

Terminals are built in, with extra attention to Claude Code and Codex. A panel shows which agent is working, which one waits for an answer and what each has changed. When you quit and reopen Adar, those sessions resume.

The layout follows GitKraken Desktop, though none of its code is used. The main difference is access: Adar has no account and no paid tier, and private repositories work like any other. It runs the Git already on your Mac with your existing SSH keys and credentials, so Git 2.26 or later must be installed.

A repository whose settings would make Git run commands opens only after you trust it.

The Mac version needs Apple silicon and macOS 13 or later. It is notarized, updates itself and is built with Electron. Windows and Linux builds are on the same release page.
