---
name: "lmux"
summary: "Runs Claude Code and Codex sessions in split terminal panes and shows which agent is waiting for you."
category: "Developer tools"
tags:
  - terminal
  - terminal-emulator
  - coding-agents
  - claude-code
  - workspaces
repository: "https://github.com/sooftware/lmux"
website: "https://lmux.dev"
license: "MIT"
licenseUrl: "https://github.com/sooftware/lmux/blob/main/LICENSE"
download: "https://github.com/sooftware/lmux/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "sooftware/tap/lmux"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/sooftware/lmux"
  - "https://github.com/sooftware/lmux/blob/main/LICENSE"
  - "https://github.com/sooftware/lmux/releases/tag/v0.2.2"
  - "https://lmux.dev/docs/"
  - "https://github.com/sooftware/homebrew-tap/blob/main/Casks/lmux.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/sooftware/lmux/releases/download/v0.2.2/lmux-0.2.2-arm64.zip
    credit: lmux contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

lmux runs Claude Code and Codex sessions side by side in a terminal window. You open workspaces in a sidebar, split each into panes with tabs, and run an agent in each one. When an agent finishes, fails or needs an answer, its pane gets a coloured ring, its row a badge, and you get one notification; Shift-Command-J jumps to whichever is waiting.

Status comes from Claude Code's hooks and from Codex itself. On first launch lmux offers to install those hooks and shows the exact change to your settings file before writing it. Other agents can report status by printing one escape sequence.

- Workspaces, splits, folders and agent sessions come back after a quit, an update or a restart.
- History (Shift-Command-H) finds and reopens closed sessions.
- Hovering a sent turn lets you copy it, edit and resend it, or remove it, and Claude rewinds to before that prompt.
- An importer brings over the theme, fonts, shortcuts and open workspaces from cmux.
- Korean, Japanese and Chinese input methods work without dropped characters.

Drawing uses libghostty, and a Ghostty config's key bindings override lmux's defaults. There is no built-in browser or SSH workspace, and the settings number about ten.

lmux needs macOS 14 or later on an Apple silicon Mac. Version 0.2.2 is signed and notarized, and a Homebrew tap installs it too.
