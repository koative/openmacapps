---
name: "kooky"
summary: "Minimal native macOS terminal for AI coding agents with sidebar workspaces, split panes and session history."
category: "Developer tools"
tags:
  - terminal
  - coding-agents
  - workspaces
  - ssh
repository: "https://github.com/iAmCorey/kooky"
website: "https://github.com/iAmCorey/kooky"
license: "MIT"
licenseUrl: "https://github.com/iAmCorey/kooky/blob/main/LICENSE"
download: "https://github.com/iAmCorey/kooky/releases"
macos: "14"
notarized: false
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/iAmCorey/kooky"
  - "https://github.com/iAmCorey/kooky/blob/main/LICENSE"
  - "https://github.com/iAmCorey/kooky/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/iAmCorey/kooky/main/branding/AppIcon.png"
    credit: "kooky contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Press ⌘D or ⌘⇧D to split a terminal pane right or down while several AI coding agents run side by side. Workspaces sit in a collapsible sidebar with color tags. GPU rendering runs on libghostty. Drag tabs across panes, workspaces, or windows without dropping the live process or scrollback.

Launch Claude Code, Codex, Gemini CLI, OpenCode, or Cursor CLI from the `+` menu, or add a custom command. Sessions resume across restarts. An agent panel sorts tabs by who needs you first.

- Sidebar dots show blue when running and amber when waiting; Grok Build and Kiro CLI lack waiting dots, and tab dots turn red after a failed command.
- Git worktrees nest under their source repository, and SSH workspaces share connections and upload pasted files to remote agents.
- Session history resumes past local conversations, and Session Info shows git state, Node version, proxy, and processes.
- Keep-awake switches between Off, Auto, and Always. Auto keeps the Mac awake, including with the lid closed after one-time admin authorization, while an agent or SSH session runs.

The app requires macOS 14 or later and works with zsh, bash, and fish, and the README says it has no accounts, no telemetry, and keeps app state local. Multi-line pastes outside bracketed paste ask for confirmation, and remote OSC 52 clipboard reads need approval. macOS blocks the first launch because the app is not notarized; you can allow it in System Settings.
