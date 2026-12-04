---
name: "Transcripted"
summary: "Records and transcribes meetings and dictation on the Mac without a bot joining the call, saving plain Markdown files."
category: "Productivity"
tags:
  - meetings
  - transcription
  - speech-to-text
  - dictation
  - local-first
  - markdown
alternativeTo:
  - granola
repository: "https://github.com/r3dbars/transcripted"
website: "https://transcripted.app"
license: "MIT"
licenseUrl: "https://github.com/r3dbars/transcripted/blob/main/LICENSE"
download: "https://github.com/r3dbars/transcripted/releases/latest"
macos: "26"
arch: apple-silicon
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/r3dbars/transcripted"
  - "https://github.com/r3dbars/transcripted/blob/main/LICENSE"
  - "https://github.com/r3dbars/transcripted/releases/tag/v1.1.82"
  - "https://transcripted.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/r3dbars/transcripted/blob/main/Resources/Transcripted.icns
    credit: "Transcripted contributors"
    license: "MIT; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Transcripted records meetings from your microphone and the Mac's system audio. No bot joins the call. It works with Zoom, Google Meet, Teams, FaceTime, Slack huddles and conversations in the room. When a call starts it offers to record, and it can remind you before meetings on your calendar.

Each meeting becomes a Markdown file with frontmatter, timestamps and speaker names, ready for Obsidian or an AI tool. Transcripted splits a call by speaker and remembers names you have given before. Click any line to hear that moment again.

- A local model writes a title, a takeaway and a short summary for each meeting; it is on by default on Macs with 16 GB of memory or more.
- Hold the right Option key to dictate into any app.
- Drop audio or video files in to transcribe them, or use the bundled command-line tool.

Granola also skips the bot, but it sends meetings to its servers; Transcripted keeps the audio and text on the Mac. The default Parakeet model covers 25 European languages, and Whisper can be downloaded for others. Speech models ship inside the app, so the download is about 700 MB and transcription works offline. The app goes online only for updates, optional models and anonymous telemetry if you allow it. Transcripted needs macOS 26 on Apple silicon. The developer says the download is signed and notarized, and it updates itself through Sparkle.
