---
name: "kagan"
summary: "Runs Claude Code, Codex and other coding agents side by side, each in its own Git worktree."
category: "Developer tools"
tags:
  - "coding-agents"
  - "worktrees"
  - "terminal"
  - "git"
  - "cross-platform"
repository: "https://github.com/kagan-sh/kagan"
website: "https://kagan.sh"
license: "Apache-2.0"
licenseUrl: "https://github.com/kagan-sh/kagan/blob/main/LICENSE"
download: "https://github.com/kagan-sh/kagan/releases/latest"
freeDownload: true
macos: "11"
arch: "both"
notarized: true
homebrew: "kagan-sh/tap/kagan"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/kagan-sh/kagan"
  - "https://github.com/kagan-sh/kagan/releases/tag/v0.30.1"
  - "https://kagan.sh"
  - "https://github.com/kagan-sh/kagan/blob/main/README.md"
  - "https://github.com/kagan-sh/kagan/blob/main/book/src/start.md"
  - "https://github.com/kagan-sh/kagan/blob/main/book/src/data.md"
  - "https://github.com/kagan-sh/kagan/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/kagan-sh/kagan/blob/main/assets/brand/png/kagan-app-icon-512.png", "credit": "kagan contributors", "license": "Apache-2.0; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Start a thread in kagan, choose Claude Code, Codex or another agent, and it gets a separate Git worktree to work in. Your project folder stays as it was, so several agents can try different things in one repository at once.

A thread opens as a chat for agents that support it, or as a plain terminal for any program. When the agent stops, the Changes panel shows its diff. Comments you leave on single lines go back to the agent as instructions.

- Schedules written in plain English start a thread at a set time, and one that fails three times in a row pauses.
- A usage view shows the remaining limits for Claude, Codex and Antigravity.
- A preview can run your project's scripts, once you allow that.
- Plugins are JavaScript, often written by the agent itself. You approve each power a plugin asks for.
- The `kg` command controls projects and threads from Terminal.

The agents are not included. Install and sign in to them first, and pay their providers as usual. kagan itself has no account or telemetry, and it looks for updates only after you enable that. Threads, including terminal text, are saved unencrypted in a folder in your home directory.

The project is new and warns of breaking changes, so keep important work committed. Version 0.30.1 is a universal app for macOS 11 or later, signed and notarized. The disk image does not add `kg` to your path; the Homebrew cask does. Windows and Linux builds are available.
