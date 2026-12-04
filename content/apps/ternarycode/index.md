---
name: "TernaryCode"
summary: "Runs Claude Code, Codex, OpenCode and Antigravity CLI in tabbed terminals per project and flags the agents waiting on you."
category: "Developer tools"
tags:
  - coding-agents
  - claude-code
  - terminal
  - agents
  - git
  - cross-platform
repository: "https://github.com/ilhamnadhif/ternarycode"
website: "https://ilhamnadhif.github.io/ternarycode/"
license: "MIT"
licenseUrl: "https://github.com/ilhamnadhif/ternarycode/blob/main/LICENSE"
download: "https://github.com/ilhamnadhif/ternarycode/releases/latest"
macos: "12"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/ilhamnadhif/ternarycode"
  - "https://github.com/ilhamnadhif/ternarycode/blob/main/LICENSE"
  - "https://github.com/ilhamnadhif/ternarycode/releases/latest"
  - "https://ilhamnadhif.github.io/ternarycode/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/ilhamnadhif/ternarycode/blob/main/assets/icon_1024.png
    credit: TernaryCode contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

TernaryCode is a terminal workspace for coding agents across several projects. You add a project folder, press Shift-Command-A to start Claude Code, Codex, Antigravity CLI or OpenCode in a tab, a split pane or a new worktree, and every pane shows what runs there, its status and which account it uses.

Hooks tell it when an agent needs input, is running, has finished or failed. A question from an agent appears as a notice in the pane with Approve and Reject buttons, and the Inbox lists everything waiting, with Command-J jumping to the next one.

- The Overview shows each project's live terminal in tiles that you can type into.
- Several Claude Code and Codex accounts keep separate logins, show their 5-hour and weekly usage, and fail over to the next account with the same conversation.
- A side panel holds diffs per run or commit, a file browser, history and a built-in browser that agents can drive.
- Commit and push or open a pull request with one button, using a message drafted from the agent's task.
- A phone on the same Wi-Fi can follow output and answer agent questions.

It is written in Rust and also runs on Windows and Linux. The Mac build supports macOS 12 or later on Apple silicon and Intel. It is not signed or notarized, so a DMG downloaded in a browser needs Open Anyway in Privacy and Security settings; the project's install script checks the download and avoids that step. The app updates itself.
