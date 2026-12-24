---
name: "Presspeech"
summary: "Free push-to-talk dictation for Apple silicon Macs: speech recognition runs on your Mac, with no account or cloud service."
category: "Productivity"
tags:
  - voice-typing
  - dictation
  - speech-to-text
  - privacy
alternativeTo:
  - wispr-flow
repository: "https://github.com/rcourtman/presspeech"
website: "https://rcourtman.github.io/presspeech/"
license: "MIT"
licenseUrl: "https://github.com/rcourtman/presspeech/blob/main/LICENSE"
download: "https://github.com/rcourtman/presspeech/releases"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/rcourtman/presspeech"
  - "https://github.com/rcourtman/presspeech/blob/main/LICENSE"
  - "https://github.com/rcourtman/presspeech/releases"
  - "https://rcourtman.github.io/presspeech/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/rcourtman/presspeech/releases/download/v0.3.11/Presspeech.zip"
    credit: "Richard Courtman"
    license: "MIT; upstream app icon, trademarks retained"
---

Hold the Right Option key, speak, and release to insert your words at the cursor. Presspeech runs speech recognition on the Apple Neural Engine using NVIDIA's Parakeet TDT v3 model through FluidAudio, with no account, subscription, or cloud transcription path. Unlike Wispr Flow, which sends audio to the cloud, Presspeech keeps dictation on your Mac.

- Warm inference takes roughly 90 to 150 ms, and audio is discarded from memory after transcription.
- Modes include hold-to-talk or press-to-toggle, custom hotkeys, local correction rules, text shortcuts, spoken formatting, and filler-word removal.
- It auto-detects 25 European languages and does no AI rewriting or meeting notes.
- When you switch windows or a browser hides the target field, it copies text for manual paste; same-window moves may go undetected.
- Setup asks for Microphone, Accessibility, and Input Monitoring permissions to record, paste, and detect the hotkey.

Presspeech requires an Apple silicon Mac running macOS 14 or later. The release build is signed and notarized. On a clean install, Setup asks before downloading the 500 to 600 MB speech model from Hugging Face. Existing installs with a missing model may download at launch.

Public model requests strip inherited Hugging Face account tokens and exclude audio and transcripts. Valid lowercase `https_proxy` or `http_proxy` variables still route requests, and malformed values stop the app from starting.
