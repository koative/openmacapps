---
name: "Talkify"
summary: "Types what you say into any app while you hold fn, using Apple's on-device speech, translation and language models."
category: "Productivity"
tags:
  - dictation
  - speech-to-text
  - voice-typing
  - notch
  - translation
alternativeTo:
  - wispr-flow
repository: "https://github.com/tornikegomareli/Talkify"
website: "https://usetalkify.app"
license: "MIT"
licenseUrl: "https://github.com/tornikegomareli/Talkify/blob/main/LICENSE"
download: "https://github.com/tornikegomareli/Talkify/releases/latest"
macos: "26"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/tornikegomareli/Talkify"
  - "https://github.com/tornikegomareli/Talkify/blob/main/LICENSE"
  - "https://github.com/tornikegomareli/Talkify/releases/tag/v1.0.0"
  - "https://usetalkify.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/tornikegomareli/Talkify/releases/download/v1.0.0/Talkify.dmg
    credit: Talkify contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Talkify turns speech into typed text in whatever app has the cursor. Hold fn, speak and let go, and the words are pasted where you were typing. A quick tap of fn starts a hands-free session that runs until you tap again, and Esc cancels.

The work happens in Apple's own frameworks on the Mac: SpeechAnalyzer for recognition, the Translation framework, and Apple's Foundation Models for optional prompt shaping, which tidies or rewrites what you said. There are no models to download and no account or key. Other shortcuts cover the rest:

- Hold right Option to dictate in a second language.
- Hold right Command to dictate and translate.
- Press Option and Escape to have selected text read aloud, optionally translated first.
- Drop an audio or video file on the notch to get a transcript in the background.

Dictated text goes in by pasting, so it sits on the clipboard for about half a second before your previous clipboard comes back. A clipboard manager can catch it in that window. Read Aloud copies the selection the same way on web pages.

Compared with Wispr Flow, which sends audio to its servers, Talkify never leaves Apple's on-device stack, and that is also its limit: recognition quality and languages are whatever Apple ships. It needs macOS 26 on Apple silicon. Version 1.0.0 is notarized.
