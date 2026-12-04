---
name: "Codealong"
summary: "Gathers every Claude Code, Codex, OpenCode, Antigravity and Cursor session into one board and answers them from the notch."
category: "Developer tools"
tags:
  - coding-agents
  - ai-agent
  - notch
  - code-review
repository: "https://github.com/codealong/codealong"
website: "https://www.codealong.com"
license: "Apache-2.0"
licenseUrl: "https://github.com/codealong/codealong/blob/main/LICENSE"
download: "https://github.com/codealong/codealong/releases/latest"
macos: "13"
arch: both
notarized: true
homebrew: "codealong/tap/codealong"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/codealong/codealong"
  - "https://github.com/codealong/codealong/blob/main/LICENSE"
  - "https://github.com/codealong/codealong/releases/tag/v0.41.0"
  - "https://www.codealong.com"
  - "https://github.com/codealong/homebrew-tap/blob/main/Casks/codealong.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/codealong/codealong/releases/download/v0.41.0/Codealong_0.41.0_universal.dmg
    credit: Codealong contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Codealong finds the coding-agent sessions already running on your Mac and lists them in one window, sorted by whether they need you, are working or sit idle. It reads the records that Claude Code, Codex, OpenCode, Antigravity and Cursor write themselves, so you keep starting agents in your own terminal tabs or in the Claude and Codex apps. Nothing is wrapped or proxied, and no account or API key is involved.

Each session opens into its full conversation, searchable, with a box to reply. A double-click takes you to the exact terminal tab or app thread where it lives. Sessions are grouped by project, repository, worktree, branch and pull request, and each account's plan limits sit along the foot of the window.

On a MacBook the app docks in the notch. Closed, it counts what waits on you. Press Option-Command-period in any app and it opens on the oldest request, with Allow, Always and Deny for the command the agent wants to run. An external display gets a drawn notch of its own, or the bar can float over every app or live in the menu bar.

Automatic reviews hand each pull request that asks for your review to an agent on one of your plans. It leaves a draft review on your own GitHub account for you to finish. How much Codealong can do differs by agent and terminal; where it cannot act, it opens the session in its own app.

Codealong needs macOS 13 or later and runs on Apple silicon and Intel Macs. Version 0.41.0 is signed and notarized and updates itself. A Linux build exists, without the notch features.
