---
name: "NativeVoice"
summary: "Hold-to-talk dictation in 36 languages that sends audio to ElevenLabs with your own key and pastes text at the cursor."
category: "AI"
tags:
  - dictation
  - speech-to-text
  - voice-typing
  - cloud
alternativeTo:
  - wispr-flow
repository: "https://github.com/trustbe/nativevoice"
website: "https://nativevoice.trustbe.com"
license: "MIT"
licenseUrl: "https://github.com/trustbe/nativevoice/blob/main/LICENSE"
download: "https://github.com/trustbe/nativevoice/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/trustbe/nativevoice"
  - "https://github.com/trustbe/nativevoice/blob/main/LICENSE"
  - "https://github.com/trustbe/nativevoice/releases/latest"
  - "https://nativevoice.trustbe.com"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/trustbe/nativevoice/releases/download/v1.1.0/NativeVoice-v1.1.0.dmg"
    credit: "Jan Kafka"
    license: "MIT; upstream app icon, trademarks retained"
---

Hold the right Command key, speak, and release it to paste the finished transcript wherever your cursor sits. NativeVoice focuses on languages that Apple's built-in dictation handles poorly or omits, such as Czech, Polish, Hungarian, Ukrainian, Greek, Bulgarian, Estonian, Latvian, and Icelandic. A custom vocabulary file at `~/.config/nativevoice/vocabulary.txt` (editable from the menu bar, one term per line with `#` comments) improves recognition for names, brands, and technical terms.

On first launch, you must grant three macOS permissions. Microphone records your speech. Input Monitoring detects the trigger key and requires a restart, which the app offers to perform. Accessibility lets the app paste text; without it, transcription runs but nothing appears at your cursor.

Audio leaves your Mac and goes to ElevenLabs for transcription, so NativeVoice needs an internet connection and your own ElevenLabs API key. The app stores that key only in the macOS Keychain and bills nothing itself, since ElevenLabs charges by usage. If you are comparing it with Wispr Flow, NativeVoice is MIT-licensed and uses your own ElevenLabs key with no bundled subscription. It requires macOS 13 or later and ships as a universal build for Apple silicon and Intel Macs. Releases are signed with a Developer ID and notarized.
