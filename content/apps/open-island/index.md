---
name: "Open Island"
summary: "Shows your AI coding agents' status in the Mac notch, with permission approvals and a jump back to the right terminal."
category: "AI"
tags:
  - coding-agents
  - notch
  - terminal
  - notifications
repository: https://github.com/Octane0411/open-vibe-island
website: https://github.com/Octane0411/open-vibe-island
license: "GPL-3.0"
licenseUrl: https://github.com/Octane0411/open-vibe-island/blob/main/LICENSE
download: https://github.com/Octane0411/open-vibe-island/releases
macos: "14"
freeDownload: true
homebrew: "open-island"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/Octane0411/open-vibe-island
  - https://github.com/Octane0411/open-vibe-island/blob/main/LICENSE
  - https://github.com/Octane0411/open-vibe-island/releases/tag/v1.2.1
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/Octane0411/open-vibe-island/main/Assets/Brand/AppIcon.appiconset/icon_256x256.png
    credit: "Open Island contributors"
    license: "GPL-3.0 repository asset; trademarks retained"
---

Watch active AI coding agents from your Mac notch or top bar, approve or deny permission requests in place, and click to jump back to the session.

- Connects through hooks or plugins to agents such as Claude Code, Codex, Cursor, Gemini CLI, Antigravity, OpenCode, and Kimi CLI.
- Jumps back to tabs or panes in Terminal.app, Ghostty, iTerm2, WezTerm, tmux, Zellij, cmux, Rex, and Warp, or opens workspaces in VS Code, Zed, and JetBrains IDEs.
- Discovers local sessions automatically from transcripts and restores them across app launches.
- Lets you install or uninstall managed hooks from the Settings window; hooks fail open so agents keep running if Open Island is closed.
- Ships signed and notarized with Sparkle automatic updates, or installs via Homebrew cask.

It requires macOS 14 or later, and building from source needs Swift 6.2 and Xcode. Some integrations have limits: Antigravity Desktop activates the app instead of focusing a single conversation, and Claude Desktop sessions do not update the usage panel without an interactive terminal session.

The developer says Open Island is local-first with no server, account, or telemetry. Everything runs on your Mac over a local Unix socket, though it does check for updates through Sparkle.
