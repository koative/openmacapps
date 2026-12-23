---
name: "Glimpse"
summary: "Types what you say into any app with on-device speech models, and with a license records and transcribes meetings."
category: "Productivity"
tags:
  - dictation
  - voice-typing
  - speech-to-text
  - transcription
  - meetings
  - local-ai
  - cross-platform
alternativeTo:
  - wispr-flow
  - superwhisper
  - macwhisper
repository: "https://github.com/glimpse-hq/Glimpse"
website: "https://sayglimpse.com"
license: "AGPL-3.0"
licenseUrl: "https://github.com/glimpse-hq/Glimpse/blob/main/LICENSE"
download: "https://github.com/glimpse-hq/Glimpse/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
homebrew: "glimpse-hq/tap/glimpse"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/glimpse-hq/Glimpse"
  - "https://github.com/glimpse-hq/Glimpse/blob/main/LICENSE"
  - "https://github.com/glimpse-hq/Glimpse/releases/tag/v1.5.1"
  - "https://sayglimpse.com/download"
  - "https://github.com/glimpse-hq/homebrew-tap/blob/main/Casks/glimpse.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/glimpse-hq/Glimpse/blob/main/assets/readme/icon.png
    credit: Glimpse contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Glimpse turns speech into typed text wherever the cursor is. Press your shortcut, talk, and the words appear in the app you are using. Transcription runs on the Mac with a model you choose in Settings → Models, so it keeps working with Wi-Fi off, and on Apple silicon it can use the Neural Engine.

Dictation costs nothing and has no word limit. That part covers a custom dictionary that also learns words on its own, spoken replacements such as a phrase that expands to your address, and a searchable history. You can import the dictionary, replacements and history from another dictation app.

A paid license, with a 14-day trial, adds the rest:

- a recording mode for meetings and lectures that captures the microphone and system audio, or only chosen apps, without a bot joining the call;
- labels for up to eight speakers, worked out on the Mac;
- a library that transcribes audio or video files and exports text, Markdown, SRT or VTT;
- AI cleanup and spoken editing of selected text, with Glimpse's own local model or your own;
- scripted actions, a local speech API and a command-line tool.

Where Wispr Flow sends your voice to its servers, Glimpse transcribes on your own computer unless you add an outside speech or language model provider. Anonymous usage data goes to PostHog in the EU and can be switched off in Settings → App.

Glimpse needs macOS 14 or later. The universal 1.5.1 build is notarized, and a Windows version exists too.
