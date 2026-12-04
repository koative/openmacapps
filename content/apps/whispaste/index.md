---
name: "WhisPaste"
summary: "Pastes what you say at the cursor after a hotkey, transcribing locally with Whisper or Parakeet, with a searchable history."
category: "Productivity"
tags:
  - dictation
  - speech-to-text
  - voice-typing
  - local-ai
  - cross-platform
alternativeTo:
  - wispr-flow
repository: "https://github.com/whispaste/whispaste"
website: "https://whispaste.de"
license: "MIT"
licenseUrl: "https://github.com/whispaste/whispaste/blob/main/LICENSE"
download: "https://github.com/whispaste/whispaste/releases/latest"
macos: "13"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/whispaste/whispaste"
  - "https://github.com/whispaste/whispaste/blob/main/LICENSE"
  - "https://github.com/whispaste/whispaste/releases/tag/v1.5.5"
  - "https://whispaste.de"
assets:
  - path: ./assets/icon.png
    source: https://github.com/whispaste/whispaste/blob/main/macos/Runner/Assets.xcassets/AppIcon.appiconset/app_icon_1024.png
    credit: "WhisPaste contributors"
    license: "MIT; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

WhisPaste turns a hotkey and your voice into text at the cursor. Press Shift-Command-D, speak, and the words are pasted into whatever app has focus, from mail and chat to an editor or a terminal. The hotkey works as push-to-talk or as a toggle, and a small overlay shows a waveform while the microphone is open.

Transcription runs on the computer with one of two engines: Whisper, which covers 99 languages, or NVIDIA Parakeet, which handles about 25 and is several times faster. OpenAI and other cloud services are optional. An on-device Smart Mode can clean up, shorten or translate the text before it lands.

- Every dictation is kept with tags and full-text search, and can be exported or locked behind a PIN.
- Notes take dictation with images and version history.
- Spoken triggers expand into snippets or fill templates with several fields.
- A dictionary corrects names and terms after each dictation.

Wispr Flow does this work on its own servers; WhisPaste keeps it on your computer unless you choose a cloud service. The GitHub download is free and complete, and the paid Mac App Store version unlocks nothing extra. There are Windows and Linux versions too. Version 1.5.5 needs macOS 13 on Apple silicon and is notarized; Intel Macs stay on 1.4.2.
