---
name: "PodLocal"
summary: "Plays podcasts and turns episodes into searchable transcripts, summaries and notes with an AI provider you choose."
category: "Media"
tags:
  - "podcasts"
  - "transcription"
  - "notes"
  - "language-models"
  - "knowledge-base"
repository: "https://github.com/JinghaoZhao/podlocal"
website: "https://podlocal.madvincent.app"
license: "MIT"
licenseUrl: "https://github.com/JinghaoZhao/podlocal/blob/main/LICENSE"
download: "https://github.com/JinghaoZhao/podlocal/releases/latest"
freeDownload: true
macos: "14"
arch: "both"
notarized: true
homebrew: "jinghaozhao/tap/podlocal"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/JinghaoZhao/podlocal"
  - "https://podlocal.madvincent.app"
  - "https://github.com/JinghaoZhao/podlocal/blob/main/apps/ios/README.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/JinghaoZhao/podlocal/releases/download/v0.6.1/PodLocal-macOS-Universal.dmg
    credit: PodLocal contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

PodLocal finds a podcast through Apple's directory or a feed, plays it, and writes notes about each episode. The notes hold a summary, takeaways, questions and answers, a glossary, highlights, a mind map and a transcript that follows the audio. Click a line to jump to that moment, or ask a question and get an answer with timestamps.

Notes can be bilingual, with a translation beside the original in one of nine languages. They export to Obsidian, Notion, Readwise, Anki and SRT.

The Mac app writes nothing by itself. You connect one of these:

- a cloud provider such as Gemini, Groq, OpenRouter, DeepSeek or OpenAI, with your own API key;
- Ollama, which keeps the notes on your Mac;
- a PodLocal server that you run on a Mac, a NAS or in Docker.

That choice decides how private it is. With a cloud provider, the transcript is sent to that company. Without a server, episodes that have no published transcript also need a speech service from Groq or OpenAI. The fast on-device transcription the project advertises belongs to the server, a separate Python program installed from Terminal, and is not inside this download.

Keys are stored in the Keychain, and the app runs in Apple's sandbox. Microphone access is only for asking questions by voice.

The disk image is a notarized universal build for macOS 14 or later. The same app is in public testing for iPhone and iPad through TestFlight.
