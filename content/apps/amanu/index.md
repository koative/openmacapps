---
name: "Amanu"
summary: "Records and transcribes online meetings automatically, with local or cloud speech models and summaries."
category: "Productivity"
tags:
  - meetings
  - transcription
  - speech-to-text
  - local-first
alternativeTo:
  - granola
repository: "https://github.com/gsamat/amanu"
website: "https://amanu.me"
license: "MIT"
licenseUrl: "https://github.com/gsamat/amanu/blob/master/LICENSE"
download: "https://github.com/gsamat/amanu/releases/tag/v0.6.5"
macos: "14.2"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/gsamat/amanu"
  - "https://github.com/gsamat/amanu/blob/master/LICENSE"
  - "https://github.com/gsamat/amanu/releases"
  - "https://amanu.me"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/gsamat/amanu/master/Resources/Amanu.icns"
    credit: "Andrew Jones and Samat Galimov"
    license: "MIT; upstream app icon, trademarks retained"
---

When a call starts in Zoom, Google Meet, Telegram, or WhatsApp, Amanu captures your microphone and the call audio with no bot joining. Each session lands as ordinary files in ~/Recordings. Unlike Granola, Amanu is MIT-licensed with no account or hosted library.

- Uses a Core Audio process tap, needing no virtual audio device or kernel extension, and records crash-recoverable PCM until transcription finishes.
- Transcribes locally with Parakeet, Whisper, or GigaAM, or through AssemblyAI, OpenAI, or ElevenLabs, with an optional local live transcript.
- Summarizes with Claude Code, Codex, Anthropic, OpenAI, an OpenAI-compatible API, or Ollama, preferring CLI subscriptions over metered API keys.
- Names speakers from transcript evidence and optional calendar participants, and can delete source audio after transcription succeeds.

Amanu requires macOS 14.2 or later and ships as a signed, notarized universal app. Parakeet, live transcription, and local speaker diarization require Apple silicon. Intel Macs can record and run cloud transcription or CPU Whisper and GigaAM, though Intel has not been validated on physical hardware.

When transcription, summaries, and naming run locally, with Ollama on localhost or loopback, no meeting content leaves your Mac. Cloud and CLI summary backends receive the transcript plus available meeting context, such as its title and optional calendar participants. Anonymous usage reporting uses a random install UUID and is on by default; disable it in setup or Settings.
