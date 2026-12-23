---
name: "PzzaCode"
summary: "Runs many coding agents and shells side by side in a grid of terminals that survive closing the app."
category: "Developer tools"
tags:
  - coding-agents
  - claude-code
  - terminal
  - worktrees
  - ssh
  - mcp
  - usage-tracking
repository: "https://github.com/pzzaworks/pzza-code"
website: "https://code.pzza.works"
license: "MIT"
licenseUrl: "https://github.com/pzzaworks/pzza-code/blob/main/LICENSE"
download: "https://github.com/pzzaworks/pzza-code/releases/latest"
freeDownload: true
macos: "11"
arch: apple-silicon
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/pzzaworks/pzza-code"
  - "https://github.com/pzzaworks/pzza-code/blob/main/LICENSE"
  - "https://github.com/pzzaworks/pzza-code/releases/tag/v0.3.16"
  - "https://code.pzza.works/docs"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/pzzaworks/pzza-code/releases/download/v0.3.16/PzzaCode_0.3.16_aarch64.dmg"
    credit: "Berke (pzzaworks)"
    license: "MIT; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Each tile in the PzzaCode window is a live terminal holding a shell or a coding agent such as Claude Code, Codex or Gemini CLI. You choose a folder and an agent, and arrange the tiles as you like. Every terminal runs inside tmux, so quitting the app only disconnects the view. The agents keep working, and the grid is as you left it when you come back.

With several agents in one place, some jobs become quicker:

- send one message to every selected tile
- give the same prompt to several agents, each in its own Git worktree, and keep the best result
- see approval requests and finished turns from all sessions in one inbox
- comment on lines of a diff and hand the notes, or a failed CI log, back to the agent
- follow the weekly and five-hour limits of Claude and Codex accounts

Other Macs and Linux machines can join over SSH. PzzaCode installs a small background service on each one, forwards its ports and can move a session across with its branch and uncommitted files. That service also runs on your own Mac, on port 5190 by default.

The agents are not included. You install their command-line tools yourself and sign in with your own accounts, and nine of the 29 supported agents are marked as limited. The first launch installs Node.js and tmux through Homebrew if they are missing.

PzzaCode has no account or cloud service of its own, and dictation uses a Whisper model on the Mac. Version 0.3.16 is a notarized build for Apple silicon, for macOS 11 or later. Releases are frequent, sometimes several on one day.
