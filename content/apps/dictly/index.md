---
name: "Dictly"
summary: "Transcribes speech locally with Whisper while you hold a hotkey, pasting or copying the text."
category: "AI"
tags:
  - dictation
  - speech-to-text
  - local-ai
  - menu-bar
  - voice-typing
repository: https://github.com/vlr-code/dictly
website: https://github.com/vlr-code/dictly
license: "MIT"
licenseUrl: https://github.com/vlr-code/dictly/blob/main/LICENSE
download: https://github.com/vlr-code/dictly/releases
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/vlr-code/dictly
  - https://github.com/vlr-code/dictly/blob/main/LICENSE
  - https://github.com/vlr-code/dictly/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/vlr-code/dictly/main/Dictly/Dictly/Assets.xcassets/AppIcon.appiconset/icon_256.png
    credit: "vlr-code and Dictly contributors"
    license: "MIT repository asset; trademarks retained"
---

Hold the Fn key, speak a note, and release to paste transcribed text straight into the app you are using. Dictly records from your microphone and transcribes on your Mac with OpenAI Whisper through WhisperKit on Apple CoreML and the Neural Engine. It defaults to hold mode, or you can switch to toggle mode for longer dictation. A floating pill shows live audio while you record.

You can pick any key combo or single modifier as the hotkey, except F-keys and the keyboard dictation key, which do not yet bind cleanly. You can pin a spoken language or use auto-detect; pinning one speeds up short phrases. A base model ships inside the app, so dictation works offline right away.

- Three quality settings trade speed for retry passes against noisy audio loops.
- Auto-paste simulates Command-V, or you can keep text on the clipboard and optionally restore prior clipboard contents after pasting.
- An optional setting appends a single space after each pasted phrase to chain dictations.
- Larger Whisper models download on demand from HuggingFace inside Settings and cache under your Documents folder.

Dictly needs Apple silicon and macOS 15 or later, and the GitHub build is notarized. Microphone permission is required, while Accessibility permission is only for auto-paste. The developer says there is no cloud API, no account, and no telemetry, so audio and preferences stay on your Mac.
