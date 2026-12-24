---
name: "SpeakType"
summary: "Types what you say into any app, using a speech model that runs on your Mac; no account and no paid plan."
category: "Productivity"
tags:
  - dictation
  - speech-to-text
  - voice-typing
  - local-ai
alternativeTo:
  - wispr-flow
repository: "https://github.com/karansinghgit/speaktype"
website: "https://tryspeaktype.com"
license: "MIT"
licenseUrl: "https://github.com/karansinghgit/speaktype/blob/main/LICENSE"
download: "https://github.com/karansinghgit/speaktype/releases"
arch: both
macos: "13"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/karansinghgit/speaktype"
  - "https://github.com/karansinghgit/speaktype/blob/main/LICENSE"
  - "https://github.com/karansinghgit/speaktype/releases"
  - "https://tryspeaktype.com"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/karansinghgit/speaktype/releases/download/v2.0.0/SpeakType_2.0.0_universal.dmg"
    credit: "Karan Singh"
    license: "MIT; upstream app icon, trademarks retained"
---

Hold the fn key on your Mac, say what you want to write, and release, and SpeakType types the words straight into your active app.

- Downloads one speech model from 75 MB to 1.6 GB the first time you set it up, and lets you swap models later.
- Offers fast Parakeet models for English and other European languages on Apple silicon, plus Whisper models for broader language coverage.
- Removes filler words such as "um" and lets you add custom names or terms it gets wrong.
- Saves a local dictation history so you can copy or replay past clips, and puts back anything previously on your clipboard.
- Migrates your history, dictionary, and settings from SpeakType 1, though you must download a speech model again because SpeakType 2 uses a different format.

The universal Mac build runs on macOS 13 or later for both Apple silicon and Intel, though Parakeet models are not offered on Intel Macs. Unlike Wispr Flow, SpeakType is open source, needs no account, and keeps transcription offline on your computer. Releases are signed with a Developer ID and notarized.

First launch asks for microphone and accessibility access so the app can hear you and insert text. The developer says nothing you say leaves your computer, and no usage data is collected. SpeakType only goes online when you download a model or check for updates, and update checks can be turned off in Settings.
