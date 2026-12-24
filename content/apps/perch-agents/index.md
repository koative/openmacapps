---
name: "Perch"
summary: "Shows which Claude Code, Codex or OpenCode sessions need you and lets you approve or answer from the Mac notch."
category: "Developer tools"
tags:
  - coding-agents
  - notch
  - claude-code
  - menu-bar
repository: "https://github.com/asafofer/perch"
website: "https://perchapp.dev"
license: "MIT"
licenseUrl: "https://github.com/asafofer/perch/blob/main/LICENSE"
download: "https://github.com/asafofer/perch-releases/releases/latest"
macos: "15"
arch: apple-silicon
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/asafofer/perch"
  - "https://github.com/asafofer/perch/blob/main/LICENSE"
  - "https://github.com/asafofer/perch-releases/releases"
  - "https://perchapp.dev"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/asafofer/perch/main/Resources/AppIcon.icns"
    credit: "Asaf Ofer and Perch contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Check your Mac notch after a break to see which coding agents finished or need your input. Perch reads local session files for Claude Code, Codex, OpenCode, pi, and Cursor, sorting sessions waiting on you first.

From the notch, you can allow or deny commands, answer Claude or OpenCode questions, and reply to the terminal or app. Pressing Return jumps to the exact tab in Terminal, iTerm2, Ghostty, or Warp, or the pane in cmux, agterm, herdr, or tmux. Tap Cmd+Option to open the card. Press Ctrl+Option+L for all sessions.

Optional live status installs local hooks or plugins for instant updates, backing up modified config files first. Perch needs macOS 15 or later on Apple silicon. A notch is optional. The release is signed and notarized by Apple, while building from source requires Xcode 26 and Node 20. Cursor support is beta. Headless `claude -p` or `codex exec` runs are excluded.

There is no account, analytics, or telemetry, and the developer says your sessions, prompts, and code never leave your Mac. Perch goes online only to check GitHub for updates roughly hourly and to send feedback through Vercel when you submit it. Accessibility enables Cmd+Option and typed replies, Automation switches terminal tabs, and Files prompts once per project folder.
