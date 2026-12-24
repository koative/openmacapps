---
name: "JustSessions"
summary: "Lists, searches, resumes, and deletes sessions from Claude Code, Codex, and other coding CLIs in one Mac workspace."
category: "Developer tools"
tags:
  - terminal
  - coding-agents
  - ssh
  - claude-code
repository: "https://github.com/yangzichao/JustSessions"
website: "https://yangzichao.github.io/JustSessions/"
license: "MIT"
licenseUrl: "https://github.com/yangzichao/JustSessions/blob/main/LICENSE"
download: "https://github.com/yangzichao/JustSessions/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/yangzichao/JustSessions"
  - "https://github.com/yangzichao/JustSessions/blob/main/LICENSE"
  - "https://github.com/yangzichao/JustSessions/releases"
  - "https://yangzichao.github.io/JustSessions/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/yangzichao/JustSessions/releases/download/v1.3.0/JustSessions.dmg
    credit: JustSessions contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Press Option-Command-N to split a tab beside your coding agent, or pick a saved session from the sidebar to read and resume it. JustSessions wraps Claude Code, Codex CLI, Antigravity CLI, Kiro CLI, OpenCode, and Pi while keeping their own terminal interfaces and logins. It groups sessions by project, searches message text and tool summaries, pins favorites, bookmarks lines with tags, and deletes saved sessions. You can branch conversations in the app for four CLIs; Antigravity and Kiro use `/fork` and `/rewind` inside the CLI.

Local and SSH projects share one sidebar when remote hosts have `rsync` and the CLI installed. Tabs reopen on launch, though splits return as separate tabs, and you can choose SwiftTerm or Ghostty for rendering. Closing a tab can keep the CLI alive in tmux, which is bundled locally. SSH hosts need their own tmux, and plain shell tabs skip it. Turn-finished alerts cover all CLIs; all except Kiro also alert for input.

The app requires macOS 14 or later on Apple silicon, with each CLI installed and signed in. It is signed, notarized, MIT licensed, and updates via Sparkle. The developer says it reads existing CLI history without uploading conversations. Remote history caches on your Mac, and each CLI still talks to its own provider.
