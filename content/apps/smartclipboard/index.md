---
name: "SmartClipboard"
summary: "Menu bar clipboard manager with a searchable local history, snippets, number-key paste and optional AI search."
category: "Productivity"
tags:
  - clipboard
  - clipboard-manager
  - snippets
  - menu-bar
alternativeTo:
  - paste
repository: "https://github.com/saihgupr/SmartClipboard"
website: "https://github.com/saihgupr/SmartClipboard"
license: "MIT"
licenseUrl: "https://github.com/saihgupr/SmartClipboard/blob/main/LICENSE"
download: "https://github.com/saihgupr/SmartClipboard/releases/latest"
macos: "14"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/saihgupr/SmartClipboard"
  - "https://github.com/saihgupr/SmartClipboard/blob/main/LICENSE"
  - "https://github.com/saihgupr/SmartClipboard/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/saihgupr/SmartClipboard/releases/download/v1.0.5/SmartClipboard.dmg"
    credit: "Saihgupr"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Command, Option, and V to open SmartClipboard in the center of your screen, or pull down its menu bar panel. It tracks what you copy. Paste recent entries with Command plus a number key, or paste a sequence in order with Option plus a number key. Type a slash command to insert reusable code snippets or prompt templates, and arrow between snippets and history in one list.

You can search past copies by plain dates or times such as "today", "yesterday", or "2:30 PM". Optional AI search answers natural-language questions using either a local Ollama model on your Mac or Google Gemini with your own API key. Ollama unloads local models after five minutes of inactivity by default, and smaller local models may need simpler wording than Gemini. You can import existing history from Alfred, BetterTouchTool, or Keyboard Maestro, and pick from four visual themes.

SmartClipboard runs on macOS 13.0 or later. Unlike Paste, it is free and open source under the MIT license. Because the download lacks a paid Apple Developer ID signature, Gatekeeper blocks the first launch until you approve it in Privacy & Security or clear its quarantine attribute. Clipboard items from password managers are ignored, and Command, Shift, and N toggles incognito mode so nothing gets saved. All history stays on your device unless you enable Gemini, which sends queries through your API key.
