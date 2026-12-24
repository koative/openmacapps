---
name: "SpotAsk"
summary: "Menu bar assistant: press Option-Space to ask an AI model with your own API key, or act on selected text."
category: "AI"
tags:
  - menu-bar
  - keyboard-shortcuts
  - language-models
  - chat
repository: "https://github.com/shiquda/SpotAsk"
website: "https://shiquda.github.io/SpotAsk/"
license: "AGPL-3.0"
licenseUrl: "https://github.com/shiquda/SpotAsk/blob/main/LICENSE"
download: "https://github.com/shiquda/SpotAsk/releases/latest"
macos: "15"
arch: both
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/shiquda/SpotAsk"
  - "https://github.com/shiquda/SpotAsk/blob/main/LICENSE"
  - "https://github.com/shiquda/SpotAsk/releases"
  - "https://shiquda.github.io/SpotAsk/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/shiquda/SpotAsk/releases/download/v0.3.4/SpotAsk-0.3.4-arm64.dmg
    credit: SpotAsk contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Highlight text in Safari, Xcode, or Notes to translate, explain, summarize, or polish it in place, or press Option-Space to summon a quick prompt window over any app. Press Escape to dismiss the window or stop a streaming reply. You can paste screenshots or drop in images, text, and code files for multi-turn chats with custom prompt presets.

SpotAsk works with your own OpenAI-compatible, Anthropic, or Gemini endpoint and model ID. External Ask sends a question in one click to web tools such as ChatGPT or Perplexity, local CLI agents in Terminal, or desktop apps through custom URI schemes. Turn on automatic routing to let a decision model recommend a destination with a confidence score before sending.

You need macOS 15 or later, and separate Apple silicon and Intel downloads are provided alongside a Homebrew cask. Building from source requires Xcode 16 or later, and custom builds need Personal Team signing for Spotlight, Siri, and Shortcuts support.

API keys are stored in a local credentials file readable only by your macOS user, not in Keychain, and go only to your configured provider. The developer says there is no telemetry, and no account is required. Selection features request Accessibility permission only after you turn them on.
