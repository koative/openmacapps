---
name: "ClangNotch"
summary: "Watches Claude Code, Codex and Gemini from the notch and holds risky commands until you approve them."
category: "Developer tools"
tags:
  - notch
  - coding-agents
  - usage-tracking
  - menu-bar
  - clipboard-manager
repository: "https://github.com/Clang-error/clangnotch"
website: "https://clang-error.github.io/clangnotch/"
license: "MIT"
licenseUrl: "https://github.com/Clang-error/clangnotch/blob/main/LICENSE"
download: "https://github.com/Clang-error/clangnotch/releases/latest"
freeDownload: true
macos: "14.2"
arch: both
notarized: true
homebrew: clang-error/tap/clangnotch
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/Clang-error/clangnotch"
  - "https://github.com/Clang-error/clangnotch/blob/main/LICENSE"
  - "https://github.com/Clang-error/clangnotch/releases/tag/v2.2.0"
  - "https://clang-error.github.io/clangnotch/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Clang-error/clangnotch/blob/main/ClangNotch/Resources/AppIcon.icns
    credit: ClangNotch contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

ClangNotch uses the area around the MacBook notch to follow AI coding agents. While Claude Code, Codex or Gemini works, the notch names the tool in use. When a reply ends or an agent waits for you, a panel drops down with the first line of the answer and a button that opens the right terminal.

- Questions and permission requests can be answered there. Codex questions are shown, but you reply in Codex.
- Risky commands from Claude Code and Codex pause for review, even when the agent runs without permission prompts.
- A page for each agent lists its five-hour and weekly limits, tokens per day and open sessions.
- Agents on a remote computer can be followed over SSH.
- Other tabs hold clipboard history, volume per app, battery levels, a speed test, Sidecar and a keyboard lock. Each one can be switched off.

The command check is a second look and no sandbox. It recognises known patterns only: in the project's own test of 111 harmful commands, 30 went unnoticed.

To work, the app reads the session files these agents write and adds hooks to the settings of Claude Code and Codex. Some features ask for Accessibility or other permissions when you turn them on. The speed test uses Cloudflare's servers. An iPhone companion exists as a beta.

Version 2.2.0 is a universal build for Apple silicon and Intel, notarized by Apple, and needs macOS 14.2 or later. The project page is available in English, Korean and Simplified Chinese.
