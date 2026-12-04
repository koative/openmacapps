---
name: "Gitā"
summary: "Shows Git history across tabs and workspaces, with GitHub pull requests, Vercel deployments and coding agents beside each commit."
category: "Developer tools"
tags:
  - git-client
  - git
  - github
  - worktrees
  - coding-agents
alternativeTo:
  - gitkraken
  - tower
repository: "https://github.com/clever-mechanisms/gita"
website: "https://getgita.app"
license: "MIT"
licenseUrl: "https://github.com/clever-mechanisms/gita/blob/main/LICENSE"
download: "https://github.com/clever-mechanisms/gita/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/clever-mechanisms/gita"
  - "https://github.com/clever-mechanisms/gita/blob/main/LICENSE"
  - "https://github.com/clever-mechanisms/gita/releases/tag/v0.3.1"
  - "https://getgita.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/clever-mechanisms/gita/releases/download/v0.3.1/Gita-0.3.1-macos.zip
    credit: Gitā contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Gitā opens your repositories in tabs and draws their history as a dense, zoomable graph of every branch. You stage files or single hunks, commit, fetch, pull and push, and work with stashes, branches and worktrees from the same window.

Merges, rebases (interactive ones included), cherry-picks and reverts each open a review sheet with continue, skip and abort. Conflicts go to a three-way editor that walks through Current, Result and Incoming one change at a time.

- Pull requests, CI checks and Vercel deployments sit next to the commits they belong to.
- A pull request opens in its own window for line comments, reviews and merging through your `gh` session.
- Sessions of Claude Code, Codex and other coding agents appear beside their commits, and Gitā tells you when one waits for input.
- A menu bar inbox lists what needs you first, then the agents at work, then each workspace.
- Command-K searches menu commands, branches, pull requests, commits and settings.

Gitā keeps no account and stores no credentials. It reads GitHub, Vercel and agent data through the command-line tools you already have signed in. GitKraken Desktop also tracks pull requests beside its commit graph, as a commercial app for several platforms. Gitā is a Mac-only AppKit app, free under the MIT license.

It needs macOS 14 or later. Version 0.3.1 ships as a Universal ZIP for Apple silicon and Intel, signed and notarized, and updates itself through Sparkle.
