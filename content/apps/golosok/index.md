---
name: "Golosok"
summary: "Offline voice dictation for Apple silicon Macs: press Option+Space to type at the cursor, or transcribe media files."
category: "Productivity"
tags:
  - dictation
  - speech-to-text
  - local-ai
  - offline
alternativeTo:
  - wispr-flow
repository: "https://github.com/Berliner187/Golosok"
website: "https://golosok.space/en/"
license: "MIT"
licenseUrl: "https://github.com/Berliner187/Golosok/blob/main/LICENSE"
download: "https://github.com/Berliner187/Golosok/releases/latest"
macos: "14"
arch: apple-silicon
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/Berliner187/Golosok"
  - "https://github.com/Berliner187/Golosok/blob/main/LICENSE"
  - "https://github.com/Berliner187/Golosok/releases/latest"
  - "https://golosok.space/en/"
---

Dictate Russian, English, or mixed speech into any focused text field by pressing Option+Space, then press again to paste the transcript at your cursor. You can also enable hold-to-talk in Settings, press Escape to cancel without pasting or saving, or transcribe audio and video files offline. Compared with Wispr Flow, Golosok runs its speech model locally on your Mac with no cloud service.

- Uses GigaAM v4 RNN-T or Whisper Large v3, with execution offloaded to CoreML and the Apple Neural Engine.
- Transcribe MP3, WAV, M4A, MP4, and WebM files of any length without uploading them.
- Browse recent dictation history, copy entries to the clipboard, sort notes by duration or character count, and filter with tags from the menu bar.
- Check for updates from the app menu or turn on automatic updates on quit in Settings.

The README says inference runs completely locally and audio never leaves your Mac. You need an Apple silicon Mac (M1 through M5) running macOS 14 or later, plus Microphone and Accessibility permissions for recording and pasting text.

Golosok ships without a paid Apple Developer ID, so Gatekeeper blocks the first launch. Control-click the app and choose Open, or run `xattr -cr /Applications/Golosok.app` (the latest release notes also suggest `sudo xattr -rd com.apple.quarantine /Applications/Golosok.app`).
