---
name: "Spit"
summary: "On-device voice dictation with WhisperKit: a hotkey starts recording and the text is typed where your cursor is."
category: "Utilities"
tags:
  - dictation
  - voice-typing
  - speech-to-text
  - transcription
alternativeTo:
  - wispr-flow
repository: "https://github.com/Draxo-io/spit"
website: "https://getspit.app"
license: "MIT"
licenseUrl: "https://github.com/Draxo-io/spit/blob/main/LICENSE"
download: "https://github.com/Draxo-io/spit/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Draxo-io/spit"
  - "https://github.com/Draxo-io/spit/blob/main/LICENSE"
  - "https://github.com/Draxo-io/spit/releases/latest"
  - "https://getspit.app"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/Draxo-io/spit/releases/download/v2.3/Spit-2.3.dmg"
    credit: "Rafael Lopes"
    license: "MIT; upstream app icon, trademarks retained"
---

Tap the Globe key to start and stop recording, or hold it for push-to-talk, and Spit inserts the transcript at your cursor through the Accessibility API. When an app rejects direct insertion, Spit falls back to pasting with Command-V. While you speak, a live preview streams words on screen using Apple's SFSpeechRecognizer.

Spit requires Apple silicon (M1 or newer) and macOS 14 or later, so Intel Macs cannot run it. Post-transcription auto-translate needs macOS 15 or later because it relies on the system Translation API. Building the app from source also requires Xcode 15 or later. The build is notarized, so macOS opens it normally.

Transcription runs locally through WhisperKit. You can pause Spotify, Apple Music, and web players automatically during dictation, clean up punctuation and paragraphs with an on-device model, and keep personal word substitutions or prompt hints. Press the hotkey with text selected to hear it read aloud with AVSpeechSynthesizer. Unlike Wispr Flow, Spit is open source, needs no account, and runs without cloud servers or API keys.

The app stays inside the App Sandbox with microphone and Accessibility entitlements. The developer says it sends no audio off your Mac, collects no analytics or telemetry, and makes no network requests during normal use.
