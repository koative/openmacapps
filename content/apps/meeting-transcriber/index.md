---
name: "Meeting Transcriber"
summary: "Records Teams, Zoom, and Webex calls from the menu bar, transcribes them on the Mac, and separates speakers."
category: "Productivity"
tags:
  - meetings
  - transcription
  - speech-to-text
  - privacy
alternativeTo:
  - granola
repository: "https://github.com/pasrom/meeting-transcriber"
website: "https://meetingtranscriber.app"
license: "MIT"
licenseUrl: "https://github.com/pasrom/meeting-transcriber/blob/main/LICENSE"
download: "https://github.com/pasrom/meeting-transcriber/releases/latest"
macos: "14.2"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/pasrom/meeting-transcriber"
  - "https://github.com/pasrom/meeting-transcriber/blob/main/LICENSE"
  - "https://github.com/pasrom/meeting-transcriber/releases/latest"
  - "https://meetingtranscriber.app"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/pasrom/meeting-transcriber/releases/download/v0.8.1/MeetingTranscriber-0.8.1.dmg"
    credit: "pasrom"
    license: "MIT; upstream app icon, trademarks retained"
---

Start watching from the menu bar before your next Teams, Zoom, or Webex call, and Meeting Transcriber records both the app audio and your microphone automatically. You can also opt into browser meeting detection, microphone-based detection for apps like FaceTime or Slack Huddles, manual app recording, or file imports. MKV and WebM imports need ffmpeg.

Once a call ends, it transcribes locally with WhisperKit, Parakeet, or beta Cohere Transcribe models, then separates speakers using FluidAudio. It supports custom vocabulary, optional echo-bleed handling, voice matching across meetings, and live captions. Record-only mode skips local processing and writes recordings plus metadata for an external machine. Summaries use Markdown templates via the Claude CLI by default, an OpenAI-compatible endpoint like Ollama or LM Studio, or nothing.

Meeting Transcriber requires macOS 14.2 or later on Apple Silicon and downloads speech models on first run; the WhisperKit model is about 1 GB. If Homebrew flags the third-party tap, run `brew trust --tap pasrom/meeting-transcriber`. Microphone and Audio Recording permissions are required, while Screen Recording and Accessibility are optional for titles and Teams participant names. The download is signed and notarized by Apple.

Unlike Granola, it needs no account, joins calls with no bot, and keeps audio on your Mac. Transcript text leaves your machine only when you choose a cloud summary provider or Notion export.
