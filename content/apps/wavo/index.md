---
name: "Wavo"
summary: "Types what you say into the app you are using while you hold a hotkey, with speech recognized by local models."
category: "AI"
tags:
  - dictation
  - speech-to-text
  - voice-typing
  - local-ai
  - cross-platform
alternativeTo:
  - wispr-flow
repository: "https://github.com/vladkens/wavo-app"
website: "https://github.com/vladkens/wavo-app"
license: "MIT"
licenseUrl: "https://github.com/vladkens/wavo-app/blob/main/LICENSE"
download: "https://github.com/vladkens/wavo-app/releases/latest"
macos: "14.2"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/vladkens/wavo-app"
  - "https://github.com/vladkens/wavo-app/blob/main/LICENSE"
  - "https://github.com/vladkens/wavo-app/releases/tag/v0.4.0"
  - "https://github.com/vladkens/wavo"
assets:
  - path: ./assets/icon.png
    source: https://github.com/vladkens/wavo-app/releases/download/v0.4.0/Wavo-v0.4.0-macos-aarch64.dmg
    credit: Wavo contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Wavo puts your speech into whatever app has the cursor. Hold Option-Space, talk and let go, and the text is pasted into the chat, editor or terminal you were in; the clipboard keeps what it held before. A short tap starts a longer dictation that the next press ends, and Esc cancels.

Recognition runs on the Mac. Parakeet Ultra, a download of about 0.7 GB, is the default and covers 25 European languages, and Whisper models handle the rest of about 100. On macOS 15 or later the work goes to the Neural Engine. Models sit in the standard Hugging Face cache, so other tools that use the same files share them.

A small pill shows the input level while you speak and never takes focus. Wavo picks a USB microphone first, then the built-in one, and a Bluetooth headset only when nothing else is connected. Every dictation is kept in a searchable history with its recording, which you can replay, transcribe again or export. People moving from Handy can import its history.

Wispr Flow does the same hold-to-talk dictation but sends audio to its cloud service. Wavo needs no account and keeps the audio on your computer.

Wavo needs macOS 14.2 or later. Separate downloads exist for Apple silicon and Intel, both signed and notarized, and there are builds for Windows and Linux.
