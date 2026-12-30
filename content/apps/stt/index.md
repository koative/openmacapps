---
name: "STT"
summary: "Turns speech into text at the cursor in any app, with Whisper or Parakeet models running on the Mac."
category: "Productivity"
tags:
  - "voice-typing"
  - "dictation"
  - "speech-to-text"
  - "transcription"
  - "whisper"
alternativeTo: ["superwhisper"]
repository: "https://github.com/geragarazagh/stt"
website: "https://geragaraza.com/apps/stt/"
license: "MIT"
licenseUrl: "https://github.com/geragarazagh/stt/blob/main/LICENSE"
download: "https://github.com/geragarazagh/stt/releases/latest"
freeDownload: true
macos: "13"
arch: "apple-silicon"
notarized: true
homebrew: "geragarazagh/tap/stt"
featured: false
added: "2026-12-30"
verified: "2026-12-30"
screenshots: []
sources:
  - "https://github.com/geragarazagh/stt"
  - "https://github.com/geragarazagh/stt/releases/tag/v0.19"
  - "https://geragaraza.com/apps/stt/"
  - "https://github.com/geragarazagh/stt/blob/main/AGENTS.md"
  - "https://github.com/geragarazagh/stt/blob/main/skills/stt/SKILL.md"
  - "https://github.com/geragarazagh/stt/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/geragarazagh/stt/blob/main/docs/icon.png", "credit": "STT contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Press Option-Command-Space, speak, press it again, and the words appear where the cursor is. Holding the key works too. The model runs on the Mac: you choose TheWhisper, a further trained version of OpenAI Whisper, or the quicker Parakeet. Either is one download of 740 to 890 MB.

Anything you copy while speaking goes into the text at the moment you copied it. Say "here is the link", copy the link, keep talking, and it stands in the right place.

- A dictionary fixes names and terms the model mishears, and syncs between your Macs through iCloud.
- The history keeps each text with its sound, so a recording can be transcribed again with another model.
- Audio and video files become text or SRT subtitles.
- Music can be paused and other sound muted while you dictate.

Superwhisper can pass a dictation through a language model that rewrites it. STT does not. You get what the speech model heard, with your own replacements applied and nothing else changed.

The `stt-cli` tool transcribes files, searches the history and edits the dictionary from Terminal. A second edition has no window and is set up entirely with commands.

STT needs the microphone, and the Accessibility permission to put text into other apps. Version 0.19 needs an Apple silicon Mac with macOS 13 or later, and the build is signed and notarized.
