---
name: "Hone"
summary: "Rewrites, proofreads or translates selected text in any app and improves prompts with your own AI."
category: "Writing"
tags:
  - "ai-writing"
  - "writing"
  - "menu-bar"
  - "keyboard-shortcuts"
  - "translation"
repository: "https://github.com/dvd90/hone"
website: "https://github.com/dvd90/hone"
license: "MIT"
licenseUrl: "https://github.com/dvd90/hone/blob/main/LICENSE"
download: "https://github.com/dvd90/hone/releases/latest"
freeDownload: true
macos: "14"
arch: "both"
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/dvd90/hone"
  - "https://github.com/dvd90/hone/releases/tag/v1.2.0"
  - "https://github.com/dvd90/hone/blob/main/README.md"
  - "https://github.com/dvd90/hone/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/dvd90/hone/blob/main/AppIcon.icns", "credit": "Hone contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Select a paragraph, press Control-Option-Space and pick an action from the panel beside your cursor. Hone can proofread, shorten, translate, summarize or change the tone, and you decide whether the result replaces the original or goes to the clipboard.

The action it is named for works on prompts. Improve Prompt rewrites a rough request for an AI model, scores it before and after, explains what was weak and lists what it assumed. It can draw on a saved profile, attached files or notes from an Obsidian vault.

- Number keys choose an action, so the mouse is optional.
- You can add actions with your own instructions.
- The main window keeps a history and lets you refine a result.

Hone has no model of its own. By default it calls Claude Code, and it can use the Codex or Gemini command-line tools, which draw on a subscription you already have. An Anthropic or OpenAI-compatible key works too, and pointing it at Ollama or LM Studio keeps the text on your Mac. Otherwise the text goes to the provider you picked. Keys are stored in the Keychain.

Accessibility access lets the shortcut read the selection and paste the answer. Without it, Hone works from the clipboard.

Version 1.2.0 is a universal app for macOS 14 or later. It is ad-hoc signed and not notarized, so the first launch needs Open Anyway in Privacy & Security. The Terminal update command and the update button in the app fetch new versions without that Gatekeeper check. macOS may also ask for Accessibility again after an update.
