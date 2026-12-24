---
name: "Tweaks"
summary: "Hotkey menu that rewrites or polishes clipboard text through an AI endpoint, local by default."
category: "AI"
tags:
  - local-ai
  - clipboard
  - writing
repository: "https://github.com/dinoki-ai/tweaks"
website: "https://tweaks.io/"
license: "MIT"
licenseUrl: "https://github.com/dinoki-ai/tweaks/blob/main/LICENSE"
download: "https://github.com/dinoki-ai/tweaks/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/dinoki-ai/tweaks"
  - "https://github.com/dinoki-ai/tweaks/blob/main/LICENSE"
  - "https://github.com/dinoki-ai/tweaks/releases"
  - "https://tweaks.io/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/dinoki-ai/tweaks/releases/download/0.0.11/Tweaks-0.0.11.dmg"
    credit: "Dinoki Labs"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Control-T after copying text to open Tweaks' centered menu of up to four quick actions. Hit a number key from 1 to 4 or click an action to rewrite, rephrase, or polish your text without leaving the current app.

Tweaks sends the selection to your configured OpenAI-compatible endpoint and streams the response straight into the active app using simulated Command-V pastes. Once finished, it restores your original clipboard. If the request fails, it falls back to pasting the unchanged text.

- Configurable action titles, descriptions, and system prompts in Settings under Quick Actions
- Custom global hotkey recording, with the active shortcut paused while you record a new one
- Optional automatic app updates powered by Sparkle
- Local default endpoint at `http://localhost:1337` through Osaurus

You need an Apple silicon Mac running macOS 14.0 or later, Accessibility permission for the hotkey, and a separate Osaurus installation via Homebrew with a downloaded model. Intel Macs are not supported, and apps using Secure Input can block simulated pastes. Clipboard text is sent only to the endpoint you configure, keeping it local when you stick with Osaurus, or sending it to whatever remote server you choose. Releases are signed with a Developer ID and notarized.
