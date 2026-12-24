---
name: 'AutoDoc'
summary: "Records meeting screen and audio locally with transcripts, editable notes, answers, and timestamped replay."
category: 'Productivity'
tags:
  - meetings
  - transcription
  - local-ai
  - screen-recording
  - cross-platform
repository: https://github.com/DuetDisplay/AutoDoc
website: https://getautodoc.com/
license: AGPL-3.0
licenseUrl: https://github.com/DuetDisplay/AutoDoc/blob/main/LICENSE
download: https://github.com/DuetDisplay/AutoDoc/releases
macos: "14"
arch: apple-silicon
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/DuetDisplay/AutoDoc
  - https://github.com/DuetDisplay/AutoDoc/blob/main/LICENSE
  - https://github.com/DuetDisplay/AutoDoc/releases
  - https://getautodoc.com/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/DuetDisplay/AutoDoc/main/build/icon.png
    credit: 'Duet Display (AutoDoc)'
    license: 'AGPL-3.0 repository asset; AutoDoc name and logo retained by Duet Display'
---

Click a timestamp in your meeting notes to replay that moment in the recorded video. AutoDoc records your screen, microphone, and system audio on your Mac, transcribes locally with MLX models, and generates editable notes through a local Ollama runtime. It requires no AutoDoc account or AI API key.

When a Zoom, Meet, Teams, Webex, or Slack call starts, the menu bar app offers to record. You can connect Google or Microsoft calendars, or read macOS Calendar entries without signing in, and set auto-record per event. If two events overlap, it prompts you to pick the right meeting.

- Separates your microphone as Me and combined system audio as Them, without identifying remote participants.
- Searches every transcript and note and exports to PDF, Word, or Markdown. Ask AI (beta) answers questions locally on supported Macs, excluding 8 GB systems.
- Omits action items while Next Steps is disabled, so check the transcript for follow-ups.
- Encrypts stored recordings, transcripts, and notes with AES-256-GCM, protecting the key in macOS Keychain when available.

AutoDoc requires macOS 14 or later on Apple Silicon, with no Intel or Rosetta support, and at least 8 GB of RAM. On 8 GB Macs, it handles English only and takes longer to produce notes. A one-time model download needs roughly 10 GB and network access; after that, processing works offline. Analytics and crash reporting remain opt-in, and Duet's stateless OAuth worker only exchanges calendar tokens without seeing meeting content.
