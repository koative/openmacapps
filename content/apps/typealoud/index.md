---
name: "TypeAloud"
summary: "Types what you say at the cursor while you hold a key, transcribing on the Mac with Qwen3-ASR or Nemotron models."
category: "Productivity"
tags:
  - dictation
  - speech-to-text
  - voice-typing
  - local-ai
  - menu-bar
  - cross-platform
alternativeTo: ["wispr-flow"]
repository: "https://github.com/hellotaotao/typealoud"
website: "https://typealoud.app"
license: "GPL-3.0"
licenseUrl: "https://github.com/hellotaotao/typealoud/blob/main/LICENSE"
download: "https://github.com/hellotaotao/typealoud/releases/latest"
macos: "10.15"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/hellotaotao/typealoud"
  - "https://github.com/hellotaotao/typealoud/blob/main/LICENSE"
  - "https://github.com/hellotaotao/typealoud/releases/tag/v1.25.1"
  - "https://typealoud.app"
  - "https://wisprflow.ai/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/hellotaotao/typealoud/blob/main/assets/icon.png
    credit: TypeAloud contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

TypeAloud turns speech into typing. Hold the right Command key, talk, and let go: the transcript is inserted at the cursor of whatever app is in front. Double-tap the key to record hands-free, press it again to finish, or press Escape to cancel. A waveform shows that it is listening.

Transcription runs on your own computer by default. Qwen3-ASR comes in a 0.6B model and a larger 1.7B one, and Nemotron 3.5 adds live transcription as you speak on Apple silicon. TypeAloud copes with speech that mixes Chinese and English and with dictation that runs for minutes. An OpenRouter or OpenAI key switches to a cloud engine. A custom dictionary fixes near-miss spellings of names and terms, and automatic replacements apply to every engine.

Wispr Flow sends speech to its servers and rewrites the result, and it needs an account. TypeAloud has no account or word limit, and audio stays on the Mac with the local engines. It sends anonymous daily counts of dictations and characters, which Settings shows in full and can turn off.

TypeAloud is a Tauri app that sits in the menu bar and needs microphone and Accessibility permission. The bundle allows macOS 10.15 or later and runs on Apple silicon and Intel. Version 1.25.1 is notarized and updates itself.
