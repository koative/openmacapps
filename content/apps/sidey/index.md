---
name: "Sidey"
summary: "Opens an AI chat panel from the menu bar, beside the cursor or docked to a window, with prompts set per app for selected text."
category: "AI"
tags:
  - ai-client
  - language-models
  - ai-writing
  - popclip
  - menu-bar
alternativeTo:
  - chatgpt
repository: "https://github.com/chentao1006/Sidey"
website: "https://sidey.ct106.com/"
license: "MIT"
licenseUrl: "https://github.com/chentao1006/Sidey/blob/main/LICENSE"
download: "https://github.com/chentao1006/Sidey/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-19"
verified: "2026-12-19"
sources:
  - "https://github.com/chentao1006/Sidey"
  - "https://github.com/chentao1006/Sidey/blob/main/LICENSE"
  - "https://github.com/chentao1006/Sidey/releases/tag/v1.4.0"
  - "https://apps.apple.com/us/app/sidey-menubar-ai-assistant/id6760834274"
  - "https://github.com/koative/openmacapps/issues/136"
assets:
  - path: ./assets/icon.png
    source: https://github.com/chentao1006/Sidey/releases/download/v1.4.0/Sidey.dmg
    credit: Sidey contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Sidey opens a small chat panel from the menu bar, from a global shortcut, beside the cursor, or from a button docked to the edge of the active window. It picks the prompt you assigned to the app in front, so Xcode can get a code review while Safari gets a summary. Select text and press the shortcut, and the selection fills the input. Replies render as Markdown and can be copied or pasted back, and a bundled PopClip extension sends selected text straight to it. You can connect OpenAI, Anthropic, Gemini, a local Ollama model or other OpenAI-compatible providers with your own key. Compared with the ChatGPT desktop app, it is a thin client for whichever provider you choose, with a separate prompt for each app.

Version 1.4.0 is a universal, sandboxed build for macOS 13 or later, signed with a Developer ID and notarized, and it installs signed Sparkle updates; a paid Mac App Store build is also offered. By default Sidey sends your messages to a rate-limited relay on the developer's own domain, which needs no account or key. Clipboard text is attached to your message unless you untick it, and Accessibility access lets it read selected text in other apps, copying it with Command-C when that fails. A daily heartbeat goes to Aptabase whether or not you agree to the usage statistics it asks about. The project's privacy policy states that it sends no telemetry and never relays your messages, which the default settings contradict.
