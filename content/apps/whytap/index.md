---
name: "Whytap"
summary: "Puts dictation, meeting notes, an AI agent, screenshots, to-dos and live monitors in the MacBook notch, on your own keys."
category: "Productivity"
tags:
  - notch
  - dictation
  - voice-typing
  - meetings
  - screenshots
  - local-ai
  - mcp
repository: "https://github.com/AbsoluteMode/whytap"
website: "https://whytap.ai"
license: "MIT"
licenseUrl: "https://github.com/AbsoluteMode/whytap/blob/main/LICENSE"
download: "https://github.com/AbsoluteMode/whytap/releases/latest"
macos: "14.2"
arch: both
notarized: true
freeDownload: true
homebrew: "absolutemode/tap/whytap"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/AbsoluteMode/whytap"
  - "https://github.com/AbsoluteMode/whytap/blob/main/LICENSE"
  - "https://github.com/AbsoluteMode/whytap/releases/tag/v2.2.33"
  - "https://github.com/AbsoluteMode/homebrew-tap/blob/main/Casks/whytap.rb"
  - "https://whytap.ai"
assets:
  - path: ./assets/icon.png
    source: https://github.com/AbsoluteMode/whytap/blob/main/Resources/AppIcon.icns
    credit: Whytap contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Whytap gathers a dozen small tools into the area around the MacBook notch, where each one opens as a card. The main one is Drop: hold a key, speak, correct yourself as you go, and release to paste cleaned-up text into whatever field you were typing in.

The other tools cover jobs that usually take separate apps:

- Meeting Notes turns a call into a transcript and next steps.
- Agent answers questions in the notch, and Case asks you to approve a command before it runs.
- Shot captures and edits a region of the screen.
- History finds something you used earlier.
- Notify shows a card when a script or event fires, and Monitor shows live numbers.
- To-do and Calendar list tasks and the day ahead.
- Switch fixes a word typed in the wrong keyboard layout.
- Display Extra uses a screen's spare HDR headroom for more brightness.

Output language and a custom vocabulary tune dictation to the way you speak. The AI parts run on keys or credits you already have with OpenAI, Anthropic and other providers, on your own OpenAI-compatible server, or with local speech recognition on Apple silicon. Whytap itself is free, with no account, and the developer says it sends no telemetry.

An MCP server inside the app lets Claude Code or Codex read and change Whytap's settings for you. It needs macOS 14.2 or later. Version 2.2.33 is a Universal build for Apple silicon and Intel, signed and notarized, and a Homebrew tap from the developer installs it.
