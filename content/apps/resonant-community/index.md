---
name: "Resonant Community"
summary: "Types what you say into any app while you hold a key, and records and transcribes meetings on your Mac."
category: "Productivity"
tags:
  - voice-typing
  - dictation
  - speech-to-text
  - transcription
  - meetings
  - local-ai
  - mcp
alternativeTo:
  - wispr-flow
  - superwhisper
  - granola
repository: "https://github.com/tohmsc/resonant-community"
website: "https://github.com/tohmsc/resonant-community"
license: "MIT"
licenseUrl: "https://github.com/tohmsc/resonant-community/blob/main/LICENSE"
download: "https://github.com/tohmsc/resonant-community/releases/latest"
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
homebrew: "resonantcom/tap/resonant-community"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/tohmsc/resonant-community"
  - "https://github.com/tohmsc/resonant-community/blob/main/LICENSE"
  - "https://github.com/tohmsc/resonant-community/releases/tag/v0.1.112"
  - "https://github.com/tohmsc/resonant-community/blob/main/docs/models.md"
  - "https://github.com/tohmsc/resonant-community/blob/main/docs/privacy-and-data.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/tohmsc/resonant-community/blob/main/Sources/Resonant/Resources/AppIcon.icns
    credit: Resonant Community contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Hold a key, speak, and let go: Resonant Community pastes the text into the app you are using. The same app records meetings, including the other side of the call, and turns them into transcripts you can file by project, company or person.

Speech recognition runs on your Mac. You download a model inside the app, with a choice of Parakeet, Nemotron, Qwen3-ASR and Cohere Transcribe versions. A few need macOS 15. The app then adds punctuation, removes filler words and applies your vocabulary and per-app writing rules.

Wispr Flow does its transcription in the cloud and needs an account. Here neither is required. An AI model for rewriting is optional: your own API key, a local server such as Ollama, a command-line agent or Apple Intelligence.

Check the privacy settings before you rely on it. On a new install these are already on:

- Audio from dictation and meetings is kept.
- Details about the app you dictate into are saved with the text.
- Local context is collected after the introduction is finished.

If a coding agent is installed, the introduction also preselects giving it access to Resonant. Analytics, crash reports and cloud uploads start switched off.

Version 0.1.112 needs an Apple silicon Mac with macOS 14 or later. Its disk image holds an app that is ad-hoc signed and not notarized, unlike version 0.1.110, which the release notes describe as notarized. macOS therefore blocks the first launch until you allow it. The microphone, Accessibility and audio recording permissions are requested as you use each feature.
