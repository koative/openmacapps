---
name: "KuroCat"
summary: "Puts a 3D or 2D cat on the desktop that types and mouses along with you and shows coding agents' progress."
category: "Utilities"
tags:
  - desktop
  - keyboard
  - customization
  - coding-agents
  - mcp
  - cross-platform
alternativeTo:
  - bongo-cat
repository: "https://github.com/qianyiai/KuroCat"
website: "https://kurocat.org"
license: "MIT"
licenseUrl: "https://github.com/qianyiai/KuroCat/blob/main/LICENSE"
download: "https://github.com/qianyiai/KuroCat/releases/latest"
macos: "10.15"
arch: both
notarized: false
freeDownload: true
homebrew: "qianyiai/tap/kurocat"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/qianyiai/KuroCat"
  - "https://github.com/qianyiai/KuroCat/blob/main/LICENSE"
  - "https://github.com/qianyiai/KuroCat/blob/main/docs/i18n/README.en.md"
  - "https://github.com/qianyiai/KuroCat/releases/tag/v5.1.9"
  - "https://github.com/qianyiai/homebrew-tap"
  - "https://kurocat.org"
  - "https://store.steampowered.com/app/3419430/Bongo_Cat/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/qianyiai/KuroCat/releases/download/v5.1.9/KuroCat-v5.1.9-macos-universal.dmg
    credit: KuroCat contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

KuroCat sits a small cat in front of a keyboard and mouse on top of your other windows. When you type, click or move the pointer, its paws copy you, and the on-screen keyboard can switch between 65 percent, 98-key, 108-key and MacBook layouts. Pick a 3D figurine or a flat 2D style, and pet its head to make it purr. Bongo Cat on Steam taps along in the same way, but KuroCat draws the whole keyboard on screen and runs without Steam.

- A password field makes the cat cover its eyes, and those keys are not shown.
- Coding agents such as Claude Code, Cursor and Codex can report their state through hooks. Up to four progress labels then float above the cat, and it chimes when an agent waits for approval.
- A local MCP server lets an AI client design a custom cat from a photo of your own pet.
- OBS can show the cat as a transparent browser source with no chroma key.
- Every 500 keystrokes earn a cast in a fishing minigame.

The reactions need KuroCat enabled under Accessibility and Input Monitoring in System Settings. The MCP and OBS servers listen only on 127.0.0.1.

Version 5.1.9 is a universal build for Apple silicon and Intel and needs macOS 10.15 or later. It is not notarized, so remove the quarantine flag or install through the project's Homebrew tap, which does that for you. Builds for Windows, Linux and Android come from the same Rust and Tauri code. The documentation is published in Chinese, English and seven other languages, and the official site is kurocat.org.
