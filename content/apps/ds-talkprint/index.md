---
name: "DS TalkPrint"
summary: "Types what you say at the cursor while you hold Option, in 41 languages and with two of them at once."
category: "Productivity"
tags:
  - voice-typing
  - dictation
  - speech-to-text
  - local-ai
  - languages
  - cross-platform
alternativeTo:
  - wispr-flow
  - superwhisper
repository: "https://github.com/dstudiolabs/ds-talkprint"
website: "https://dstudio.com.ua/soft/ds-talkprint/"
license: "MIT"
licenseUrl: "https://github.com/dstudiolabs/ds-talkprint/blob/main/LICENSE"
download: "https://github.com/dstudiolabs/ds-talkprint/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
homebrew: "dstudiolabs/tap/ds-talkprint"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/dstudiolabs/ds-talkprint"
  - "https://github.com/dstudiolabs/ds-talkprint/blob/main/LICENSE"
  - "https://github.com/dstudiolabs/ds-talkprint/releases/tag/v1.0.2"
  - "https://dstudio.com.ua/soft/ds-talkprint/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/dstudiolabs/ds-talkprint/releases/download/v1.0.2/DS-TalkPrint.dmg
    credit: DS TalkPrint contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Hold Option, speak, and let go: DS TalkPrint types the words where your cursor is, in any app. Option together with another key is ignored, so your normal shortcuts keep working.

Its strong point is switching languages. You pick a main and a second one out of 41, and the app works out which you are speaking. If it guesses wrong too often, assign the left Option key to one language and the right to the other.

- A dictionary holds names and terms, and correcting a word after it is typed teaches the app.
- Your clipboard is restored after each insertion.
- Password fields are never filled.
- The interface comes in 17 languages.

Speech is recognized on your Mac. With macOS 26 or later you can use Apple's recognizer or a Whisper model. On macOS 14 and 15 only Whisper is available, and you download it from Hugging Face through the app before the first dictation.

Wispr Flow sends your audio to its servers and edits the text there. DS TalkPrint inserts what it heard. Removing filler words and polishing the style is optional and off at first, and it uses an AI service that you connect yourself, which then receives the text.

The app needs the Microphone and Accessibility permissions. There is no account. A Windows version exists, but this repository holds the source of the Mac app only.

Version 1.0.2 is a universal build for Apple silicon and Intel with macOS 14 or later, notarized by Apple.
