---
name: "SapoWhisper"
summary: "Types what you say in any app, with offline Whisper, your own server or a cloud engine."
category: "Productivity"
tags:
  - "voice-typing"
  - "dictation"
  - "speech-to-text"
  - "transcription"
  - "menu-bar"
alternativeTo:
  - "wispr-flow"
  - "superwhisper"
repository: "https://github.com/StevenACZ/SapoWhisper"
website: "https://sapo.stevenacz.com/"
license: "MIT"
licenseUrl: "https://github.com/StevenACZ/SapoWhisper/blob/main/LICENSE"
download: "https://github.com/StevenACZ/SapoWhisper/releases/latest"
freeDownload: true
macos: "14"
arch: "apple-silicon"
notarized: true
homebrew: "stevenacz/tap/sapowhisper"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/StevenACZ/SapoWhisper"
  - "https://github.com/StevenACZ/SapoWhisper/releases/tag/v2.25.0"
  - "https://sapo.stevenacz.com/"
  - "https://github.com/StevenACZ/SapoWhisper/blob/main/README.md"
  - "https://github.com/StevenACZ/SapoWhisper/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/StevenACZ/SapoWhisper/blob/main/SapoWhisper/Assets.xcassets/AppIcon.appiconset/icon_512x512.png", "credit": "SapoWhisper contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Press Option-Space, talk, and press it again: SapoWhisper pastes the text where your cursor was. The shortcut can be changed, and a recording can be paused, resumed or cancelled partway.

You decide where the speech is processed. Whisper runs on the Mac without a connection once its model is downloaded. If you own a machine with an NVIDIA card, the app can send audio there. Deepgram and ElevenLabs are the cloud options, and both need your own API key.

- Live engines show words as you speak, and a second engine can redo the full recording afterwards.
- History keeps the audio, so you can listen again or run it through a different engine.
- A vocabulary list teaches it names and technical terms.
- Optional cleanup tidies or translates the text through a language model you choose.
- Interrupted recordings are recovered the next time the app opens.

Wispr Flow handles speech on its own servers under an account. SapoWhisper needs no account, and with the local engine no audio leaves the Mac. A cloud engine receives your recording and vocabulary hints, and cleanup sends the text to its provider.

The interface is in English and Spanish. Microphone and Accessibility permissions are required, the second one to paste for you. Updates are checked on GitHub every 30 minutes unless you switch that off.

It needs an Apple silicon Mac with macOS 14 or later. The app is signed and notarized.
