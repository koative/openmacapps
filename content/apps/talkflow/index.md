---
name: "talkflow"
summary: "Types what you say into the focused app while you hold fn, using Whisper on your Mac, and records meeting notes."
category: "Productivity"
tags:
  - voice-typing
  - dictation
  - speech-to-text
  - transcription
  - meetings
  - local-ai
  - mcp
alternativeTo:
  - wispr-flow
repository: "https://github.com/saamirkhrl/talkflow"
website: "https://talkflow.live"
license: "MIT"
licenseUrl: "https://github.com/saamirkhrl/talkflow/blob/main/LICENSE"
download: "https://github.com/saamirkhrl/talkflow/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/saamirkhrl/talkflow"
  - "https://github.com/saamirkhrl/talkflow/blob/main/LICENSE"
  - "https://github.com/saamirkhrl/talkflow/releases/tag/v0.3.1"
  - "https://talkflow.live"
  - "https://wisprflow.ai"
assets:
  - path: ./assets/icon.png
    source: https://github.com/saamirkhrl/talkflow/blob/main/Packaging/AppIcon.icns
    credit: Samir Kharel
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

talkflow types your speech into whatever text field has focus. Hold fn, speak, let go, and the words are inserted once on release, so nothing is typed and retyped while you talk. Recognition runs through whisper.cpp on your Mac, with the engine bundled inside the app and an English model of about 190 MB fetched during setup.

Dictation is English only for now. Spoken punctuation, lists and filler-word removal are handled, and names you correct are remembered. A double tap of fn keeps it listening hands-free; Escape cancels. You can move the shortcut to Right Option, Right Command or a combination you record.

The Notes section records calls. It captures your microphone and, separately, the sound your Mac plays, then writes a transcript with the two voices told apart. This needs macOS 14.2 or later and the System Audio Recording permission. Summaries, action items and questions about a meeting are optional and use your own OpenAI, Anthropic, Azure or OpenRouter key.

- Meeting reminders read your calendars and offer to take notes a minute before a call.
- A local MCP server lets Claude Code and other MCP apps search your notes, read-only.
- Encrypted sync seals notes before writing them to a folder you choose, such as one in iCloud Drive.

Wispr Flow also inserts dictated text at the cursor, but it transcribes in the cloud and needs an account. talkflow keeps dictation audio in memory on your Mac and needs no sign-up.

It runs on macOS 13 or later, with a Universal disk image for Apple silicon and Intel. The build is not notarized, so the first launch has to be allowed in Privacy and Security settings.
