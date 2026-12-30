---
name: "TTS"
summary: "Reads pasted or dropped text aloud with the voices of macOS, Siri voices included, and saves it as MP3."
category: "Media"
tags:
  - "text-to-speech"
  - "read-aloud"
  - "siri-voices"
  - "mp3"
  - "accessibility"
alternativeTo: ["speechify"]
repository: "https://github.com/geragarazagh/tts"
website: "https://geragaraza.com/apps/tts/"
license: "MIT"
licenseUrl: "https://github.com/geragarazagh/tts/blob/main/LICENSE"
download: "https://github.com/geragarazagh/tts/releases/latest"
freeDownload: true
macos: "13"
arch: "apple-silicon"
notarized: true
homebrew: "geragarazagh/tap/tts"
featured: false
added: "2026-12-30"
verified: "2026-12-30"
screenshots: []
sources:
  - "https://github.com/geragarazagh/tts"
  - "https://github.com/geragarazagh/tts/releases/tag/v0.16"
  - "https://geragaraza.com/apps/tts/"
  - "https://github.com/geragarazagh/tts/blob/main/AGENTS.md"
  - "https://github.com/geragarazagh/tts/blob/main/skills/tts/SKILL.md"
  - "https://github.com/geragarazagh/tts/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/geragarazagh/tts/blob/main/docs/icon.png", "credit": "TTS contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Paste a text or drop a file into the window, choose a voice and press play. TTS reads with the voices already on your Mac, the Siri voices among them, and can save the result as an MP3. The length of the text shows before you start and follows the speed you set, from 0.6 to 3.5 times.

Speechify asks for an account and speaks in AI voices of its own. TTS has no account and offers only the voices macOS has.

- Text in several languages is split up, and each part gets a voice of its language.
- Play from Here in the context menu starts at the place you clicked.
- Read Selection in TTS in the Services menu sends over text from any other app.
- The play key, headphone buttons and Control Center work, with jumps of 15 seconds.
- The last text is there again when you reopen the app.

Siri voices have to be downloaded in System Settings first. Without them TTS falls back to the best other voice it finds. Numbers, dates and units in Russian and Ukrainian are put into the right grammatical form before they are read.

The `tts-cli` tool controls the window from Terminal, and a separate script inside the app turns text into audio files with no window at all.

Version 0.16 needs an Apple silicon Mac with macOS 13 or later, and the build is signed and notarized.
