---
name: "Lowspeak"
summary: "Types your speech wherever the cursor is while you hold fn, using OpenAI, Groq or models that run on the Mac."
category: "AI"
tags:
  - dictation
  - speech-to-text
  - voice-typing
  - local-ai
  - menu-bar
alternativeTo:
  - wispr-flow
repository: "https://github.com/sventmueller/lowspeak"
website: "https://github.com/sventmueller/lowspeak"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/sventmueller/lowspeak/blob/main/LICENSE-APACHE"
download: "https://github.com/sventmueller/lowspeak/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
homebrew: "sventmueller/tap/lowspeak"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/sventmueller/lowspeak"
  - "https://github.com/sventmueller/lowspeak/blob/main/LICENSE-APACHE"
  - "https://github.com/sventmueller/lowspeak/releases/tag/v1.0.6"
  - "https://github.com/sventmueller/lowspeak/blob/main/LICENSE-MIT"
  - "https://github.com/sventmueller/homebrew-tap/blob/main/Casks/lowspeak.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/sventmueller/lowspeak/releases/download/v1.0.6/Lowspeak-1.0.6.dmg
    credit: Lowspeak contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Lowspeak listens only while you hold the fn key. Say what you want to write, let go, and the text lands in the app you were using, whether that is mail, a chat, a code editor or a terminal. Shift or a double press locks recording for longer passages.

You choose where the speech is recognized. With your own key, OpenAI's transcription models or Groq handle it online. Whisper and NVIDIA Parakeet models run on the Mac instead, at 75 MB to 3 GB each, and can serve as a fallback when the online service fails.

- A vocabulary list teaches it names and terms.
- Optional cleanup removes filler words and tidies grammar.
- The last ten dictations stay in the menu.
- Recognition covers 35 languages.

Wispr Flow does the same hold-to-talk job through its own cloud. Lowspeak talks to the provider you pick with your key, or keeps the audio on the Mac. OpenAI bills for what it transcribes, and Groq's free plan has daily limits.

The app is written in Rust on AppKit and is about 17 MB. It needs macOS 14 or later and is a universal build. On Intel Macs the local models run on the processor and are much slower, so online transcription suits them better. The download is signed and notarized, updates through Sparkle, and a Homebrew tap installs it. The code is under MIT or Apache-2.0, at your choice.
