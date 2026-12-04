---
name: "Ieum"
summary: "Shows live captions and translations of meetings between English, Korean, Japanese and Chinese, recognized on the Mac."
category: "Productivity"
tags:
  - transcription
  - translation
  - subtitles
  - meetings
  - offline
  - menu-bar
repository: "https://github.com/stoneidev/ieum"
website: "https://ieum.calmwork.today"
license: "Apache-2.0"
licenseUrl: "https://github.com/stoneidev/ieum/blob/main/LICENSE"
download: "https://github.com/stoneidev/ieum/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "stoneidev/tap/ieum"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/stoneidev/ieum"
  - "https://github.com/stoneidev/ieum/blob/main/LICENSE"
  - "https://github.com/stoneidev/ieum/releases/latest"
  - "https://github.com/stoneidev/homebrew-tap"
  - "https://ieum.calmwork.today"
assets:
  - path: ./assets/icon.png
    source: https://github.com/stoneidev/ieum/blob/main/Resources/App/AppIcon.icns
    credit: Ieum contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Ieum (이음, "to connect") puts live subtitles on your screen during a meeting held across languages. Pick the language you hear and the one you read, any two of English, Korean, Japanese and Simplified Chinese, and a subtitle bar shows each sentence with its translation as people speak. With Both sides speak turned on, it detects the language of each sentence and translates in both directions.

Recognition uses Apple's Speech framework and translation uses Apple's Translation framework, both on the Mac. Once macOS has downloaded a language's model, captions keep working offline.

- The subtitle bar is hidden from screen sharing and recording by default, so others on the call do not see it.
- A call mode reads the other side from system audio and you from the microphone, labelling lines Me and Them.
- A reply helper turns what you type in your language into a sentence to read out in theirs.
- A vocabulary list corrects names and jargon before translation.
- Each meeting is saved as a timestamped script, and Export writes SRT subtitles.

Requirements step up with the features. Captions run on macOS 14 with the older recognizer; the faster one needs macOS 26, and conversation mode and offline translation need macOS 26.4. Meeting minute drafts appear only on Macs with Apple Intelligence. The release is an Apple silicon build with a Developer ID signature and Apple's notarization. The interface is in Korean and English.
