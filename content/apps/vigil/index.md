---
name: "Vigil"
summary: "Runs manager and worker trees of Claude Code, Codex, and OpenCode agents in separate terminals with replayable history."
category: "Developer tools"
tags:
  - coding-agents
  - terminal
  - claude-code
  - developer-utilities
repository: "https://github.com/butterlatte-zhang/vigil"
website: "https://butterlatte-zhang.github.io/vigil/"
license: "GPL-3.0"
licenseUrl: "https://github.com/butterlatte-zhang/vigil/blob/main/LICENSE"
download: "https://github.com/butterlatte-zhang/vigil/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/butterlatte-zhang/vigil"
  - "https://github.com/butterlatte-zhang/vigil/blob/main/LICENSE"
  - "https://github.com/butterlatte-zhang/vigil/releases"
  - "https://butterlatte-zhang.github.io/vigil/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/butterlatte-zhang/vigil/releases/download/v0.1.7/Vigil-macos.dmg
    credit: Vigil contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

When juggling several coding agent terminals becomes manual message shuttling, Vigil organizes Claude Code, Codex, and OpenCode into a live manager-worker tree. You can mix all three CLIs in one tree, and every node runs its own native terminal UI rendered with libghostty. As workers finish, summaries roll back up to the manager so its context stays bounded.

All global shortcuts use the Command key, so bare keys, Escape, and Control sequences pass straight to the active agent. Press Command-T for a new session. Press Command-Shift-U to jump to the latest agent waiting on you. Nodes can share a project directory with explicit file ownership or work in separate git worktrees.

Sessions save their orchestration events and node transcripts under ~/Library/Application Support/Vigil/sessions/. Finished runs stay in the sidebar for read-only replay, and pressing Enter resumes them through each CLI's native resume flag. There is no settings panel. All configuration lives in JSON files under ~/.config/vigil/.

Vigil requires macOS 14 or later, Apple silicon, and at least one supported agent CLI on your PATH. The signed, notarized disk image may still trigger a first-launch confirmation prompt asking you to click Open. Vigil is pre-1.0 software under GPL-3.0, and the README notes a separate commercial license for organizations that cannot comply with the GPL.
