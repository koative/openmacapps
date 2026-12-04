---
name: "VoxtMini"
summary: "Types speech at the cursor in any app, and translates or rewrites selected text by voice, with local models."
category: "Productivity"
tags:
  - dictation
  - speech-to-text
  - voice-typing
  - local-ai
  - translation
alternativeTo:
  - wispr-flow
repository: "https://github.com/hehehai/VoxtMini"
website: "https://actnow.dev/voxtmini"
license: "Apache-2.0"
licenseUrl: "https://github.com/hehehai/VoxtMini/blob/main/LICENSE"
download: "https://github.com/hehehai/VoxtMini/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/hehehai/VoxtMini"
  - "https://github.com/hehehai/VoxtMini/blob/main/LICENSE"
  - "https://github.com/hehehai/VoxtMini/releases/tag/v0.1.0-beta.12"
  - "https://actnow.dev/voxtmini"
assets:
  - path: ./assets/icon.png
    source: https://github.com/hehehai/VoxtMini/blob/main/resources/icon.png
    credit: "VoxtMini contributors"
    license: "Apache-2.0; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

VoxtMini types what you say into the app you are using. Tap the right Option key, speak, and the text appears at the cursor, with a live preview while you talk. Right Option with Shift translates into English, Chinese or Japanese. Control with right Option rewrites selected text from a spoken instruction such as "shorter" or "more formal".

Speech runs on local models by default: Qwen3-ASR and Whisper for recognition, and Qwen3.5 or Hy-MT2 for cleanup and translation, all on MLX and downloaded when you ask. Apple Speech and Apple Intelligence are options on macOS 26. You can also choose a remote provider per feature, such as OpenAI, Gemini, Anthropic or a local Ollama server, and only that feature's data then leaves the Mac.

- Groups of apps and websites get their own prompt and a key pressed after inserting.
- A dictionary keeps names and jargon spelled your way.
- History keeps each result with its recording, so you can play it back or retry it.

Wispr Flow sends audio to its own servers, while VoxtMini keeps it on the Mac unless you pick a provider. It is a Go rewrite of Voxt by the same developer and is still in beta. It needs macOS 15 on Apple silicon, and version 0.1.0-beta.12 is notarized.
