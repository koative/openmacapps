---
name: "o8"
summary: "Has a second coding agent review the diff another agent wrote, sends the findings back for fixes and merges the approved commit."
category: "Developer tools"
tags:
  - coding-agents
  - ai-agent
  - code-review
  - git
repository: "https://github.com/o8-run/o8"
website: "https://o8.run"
license: "MIT"
licenseUrl: "https://github.com/o8-run/o8/blob/main/LICENSE"
download: "https://github.com/o8-run/o8/releases/latest"
macos: "14"
arch: both
notarized: true
homebrew: "o8-run/tap/o8"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/o8-run/o8"
  - "https://github.com/o8-run/o8/blob/main/LICENSE"
  - "https://github.com/o8-run/o8/releases/tag/v0.1.825"
  - "https://o8.run"
  - "https://github.com/o8-run/homebrew-tap/blob/main/Casks/o8.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/o8-run/o8/releases/download/v0.1.825/o8_0.1.825_universal.dmg
    credit: o8 contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

o8 sits between the coding agents that write your code and the branch they merge into. Work arrives as a mission, one agent does it in its own git worktree, and a separate agent, ideally on a different model, reads the actual diff. If the reviewer rejects it, the saved findings go back to the agent that wrote the code, with at most two rounds of corrections. The approval is tied to the exact commit that was reviewed, and that commit is the one that merges.

It runs the agent command-line tools you already have installed, such as Claude Code, Codex and OpenCode as orchestrators, and Gemini, Cursor, Aider, Goose and others as workers. They run on your own subscriptions or keys. On macOS, dispatched workers run in an operating-system sandbox by default.

The same actions work from the desktop app, from the `o8` command the app installs, and from any MCP client. An iPhone app in TestFlight beta pairs by QR code and lets you approve work away from the desk. Some parts of the loop, such as merging on its own within project rules, are still being built.

o8 sends no analytics or crash reports. It checks for updates about once an hour, which an environment variable turns off, and an account is optional.

The Mac app needs macOS 14 or later and comes as one universal build for Apple silicon and Intel. Version 0.1.825 is signed and notarized and updates itself. Linux and Windows builds are previews.
