---
name: "Pilothouse"
summary: "Runs Claude Code, Codex, Gemini CLI and other coding agents in tabs, with one inbox for approvals and a phone remote."
category: "AI"
tags:
  - coding-agents
  - terminal
  - agents
  - cross-platform
repository: "https://github.com/aemresrbyk/pilothouse"
website: "https://usepilothouse.com"
license: "MIT"
licenseUrl: "https://github.com/aemresrbyk/pilothouse/blob/main/LICENSE"
download: "https://github.com/aemresrbyk/pilothouse/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
homebrew: "aemresrbyk/tap/pilothouse"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/aemresrbyk/pilothouse"
  - "https://github.com/aemresrbyk/pilothouse/blob/main/LICENSE"
  - "https://github.com/aemresrbyk/pilothouse/releases/tag/v1.13.1"
  - "https://usepilothouse.com"
  - "https://github.com/aemresrbyk/homebrew-tap/blob/main/Casks/pilothouse.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/aemresrbyk/pilothouse/blob/main/build/icon.icns
    credit: Pilothouse contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Pilothouse gives each of your coding projects its own terminal tab and starts the agent you chose for it there: Claude Code, Codex, Gemini CLI, Antigravity or opencode. You switch projects with Command and a number, and each tab keeps its agent's flags.

The agents themselves are the command-line tools you already installed and signed in to. Pilothouse finds them on first run, lists the folders they have worked in, and lets you pick projects from that list.

- A dot on each tab shows whether its agent is working, waiting for approval or done, with a notification and a Dock badge.
- The Inbox collects every approval prompt across tabs, with the agent's own options as buttons. Nothing is approved for you.
- When one agent hits its usage limit, a hand-off starts another with a summary of the conversation, uncommitted changes and instruction files.
- Voice prompts are transcribed on your Mac with Whisper after a one-time 574 MB model download.
- A grid view shows all tabs at once, and a resources page shows each tab's CPU and memory.

Remote control pairs a phone by QR code. The iPhone app or a web page then shows live terminals and lets you approve or deny prompts, through an encrypted relay or over Tailscale.

The Mac app is built with Electron. Separate notarized builds exist for Apple silicon and Intel, needing macOS 13 or later. The interface comes in ten languages, including English, Turkish, Chinese and Japanese. Windows and Linux versions are also available.
