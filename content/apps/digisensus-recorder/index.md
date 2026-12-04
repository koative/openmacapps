---
name: "Digisensus Recorder"
summary: "Records calls from any app without a meeting bot, then transcribes them and writes notes with decisions and action items."
category: "Productivity"
tags:
  - meetings
  - recording
  - transcription
  - calls
  - menu-bar
alternativeTo:
  - granola
  - otter-ai
  - fireflies-ai
repository: "https://github.com/Digisensus/digisensus-recorder"
website: "https://digisensus.com/call-recorder-mac/"
license: "GPL-3.0"
licenseUrl: "https://github.com/Digisensus/digisensus-recorder/blob/main/LICENSE"
download: "https://github.com/Digisensus/digisensus-recorder/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "digisensus/tap/digisensus-recorder"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Digisensus/digisensus-recorder"
  - "https://github.com/Digisensus/digisensus-recorder/blob/main/LICENSE"
  - "https://github.com/Digisensus/digisensus-recorder/releases/tag/v1.6.0"
  - "https://digisensus.com/call-recorder-mac/"
  - "https://recorder.digisensus.com/download"
  - "https://github.com/Digisensus/homebrew-tap/blob/main/Casks/digisensus-recorder.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Digisensus/digisensus-recorder/releases/download/v1.6.0/Digisensus-Recorder-1.6.0-116.zip
    credit: Digisensus Recorder contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Digisensus Recorder captures the audio of calls on your Mac: Zoom, Google Meet, Microsoft Teams, FaceTime, WhatsApp, Slack and any other app that plays a call, plus iPhone calls answered through Continuity. With auto-record on, it starts when a call begins and stops when you hang up, showing a banner with a Stop button. Your microphone and the other side are stored as separate channels in Ogg Opus files under `~/Music/Digisensus Recorder`.

No notetaker joins the meeting, and the app records audio only, never the screen. Transcripts and notes are optional. They come from the Digisensus service, which handles your first three calls without sign-up and then up to three hours a day with an email sign-in, or from any OpenAI-compatible server you choose, including one running on the Mac.

- Transcripts in about 100 languages, with speakers told apart.
- Notes list decisions with their reasons and action items by owner and date, and can go to Reminders, Things or OmniFocus.
- A calendar view, filters by app or tag, and search across every transcript.
- A bundled `recorder` command and MCP server let coding agents list, search and summarise calls.

Granola and Otter.ai keep your meetings in their cloud. Digisensus keeps the recordings as plain files on the Mac and sends audio out only when you ask for a transcript.

The interface is in 25 languages. The 1.6.0 download needs macOS 15 or later on Apple silicon, is signed and notarized, and updates itself. A Mac App Store edition and a Windows version also exist.
