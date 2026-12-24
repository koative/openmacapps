---
name: "inlaut"
summary: "Local menu bar dictation: hold a key combination, speak, and the text lands in the focused field. German and English."
category: "Productivity"
tags:
  - dictation
  - voice-typing
  - speech-to-text
  - menu-bar
alternativeTo:
  - wispr-flow
repository: "https://github.com/tobymarks/inlaut"
website: "https://inlaut.de"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/tobymarks/inlaut/blob/main/LICENSE"
download: "https://github.com/tobymarks/inlaut/releases/latest"
macos: "26"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/tobymarks/inlaut"
  - "https://github.com/tobymarks/inlaut/blob/main/LICENSE"
  - "https://github.com/tobymarks/inlaut/releases"
  - "https://inlaut.de"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/tobymarks/inlaut/main/design/inlaut-brand-kit/app-icon/inlaut-512.png"
    credit: "Tobias Marks"
    license: "Not GPL: inlaut app icon, all rights reserved per design/LICENSE-ASSETS.md; trademarks retained"
---

Hold a key combination or the Globe key, speak, and let go to insert recognized text into the focused field; the Globe key also supports double-tapping. You can switch between German and English directly from the menu, and inlaut handles sentences that mix both languages. For keyboard shortcuts, you can choose either holding to talk or pressing to start and stop.

Beyond live dictation, inlaut supports custom word replacements, exportable spoken snippets for longer stored text, and optional cleanup that drops filler sounds and repeated words. A beta self-correction option uses Apple's on-device language model to trim changed phrases without rephrasing. You can also transcribe existing audio or video files, including MP3, M4A, WAV, FLAC, MP4, MOV, and WebM with Opus audio, with optional timestamps. Transcripts are only stored when you save them.

Unlike cloud dictation tools such as Wispr Flow, inlaut runs recognition locally on your Mac with no account or subscription. The app requires Apple Silicon and macOS 26 or later, and the first run downloads a checksum-verified speech model of about 630 MB. Apple's on-device recognizer acts as a fallback if needed. Dictation asks for microphone access, and pasting into other apps needs Accessibility permission; otherwise the text stays on your clipboard. The Mac app is Developer ID signed and notarized by Apple. The developer says no dictation data or system profile is sent, audio is not saved, and daily Sparkle update checks can be disabled in Settings.
