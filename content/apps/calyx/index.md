---
name: "Calyx"
summary: "A terminal built on Ghostty for supervising several coding agents at once, with one approval inbox and diff reviews."
category: "Developer tools"
tags:
  - terminal
  - coding-agents
  - git
  - terminal-emulator
repository: https://github.com/yuuichieguchi/Calyx
website: https://getcalyx.app
license: "MIT"
licenseUrl: https://github.com/yuuichieguchi/Calyx/blob/main/LICENSE
download: https://github.com/yuuichieguchi/Calyx/releases
macos: "26"
arch: apple-silicon
freeDownload: true
homebrew: "calyx"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/yuuichieguchi/Calyx
  - https://github.com/yuuichieguchi/Calyx/blob/main/LICENSE
  - https://github.com/yuuichieguchi/Calyx/releases
  - https://getcalyx.app
  - https://formulae.brew.sh/cask/calyx
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/yuuichieguchi/Calyx/main/Calyx/Resources/AppIcon.icns
    credit: "Yuuichi Eguchi and Calyx contributors"
    license: "MIT repository asset; trademarks retained"
---

To supervise several coding agents in parallel, point Calyx at your existing CLI tools and track every pane from one sidebar and approval inbox.

Built on libghostty with Metal rendering, it supports Claude Code, Codex, OpenCode, Hermes, Grok, pi, MomongaCode 0.5.0 or later, and Google Antigravity. Turn on AI Agent IPC in Settings to wire up each installed agent. Terminals stay persistent across restarts, including SSH sessions.

- Approval Inbox collects permission prompts from every pane in one panel and never auto-approves unless you opt in.
- Mission Map displays each pane as a card with agent state, Git branch, current tool, and lines linking agents that message each other.
- Git review lets you send per-line diff comments to an agent pane, while Worktree Tasks isolate an agent on its own branch.
- AI Agent IPC uses a built-in MCP server for agent messaging and driving panes, while separate features provide command logs and `lsp_*` language server tools.

Calyx requires macOS 26 or later on Apple silicon (arm64 only). Building from source needs macOS 26.6 or later, Xcode 27 or later, Zig, and XcodeGen. Direct downloads update through Sparkle; Homebrew installs update via `brew upgrade`. External pull requests are not accepted, though issues are welcome.
