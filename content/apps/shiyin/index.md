---
name: "Shiyin"
summary: "Records meetings, transcribes them and identifies speakers on your Mac, then drafts timestamped notes with an AI of your choice."
category: "AI"
tags:
  - meetings
  - transcription
  - local-ai
  - notes
alternativeTo:
  - granola
repository: https://github.com/juinwei7/Shiyin
website: https://shiyin.weibuilds.com/en/
license: "AGPL-3.0"
licenseUrl: https://github.com/juinwei7/Shiyin/blob/main/LICENSE
download: https://github.com/juinwei7/Shiyin/releases
macos: "26"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: '2026-10-29'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/juinwei7/Shiyin
  - https://github.com/juinwei7/Shiyin/blob/main/LICENSE
  - https://github.com/juinwei7/Shiyin/releases
  - https://shiyin.weibuilds.com/en/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/juinwei7/Shiyin/main/Resources/AppIcon.icns
    credit: "juinwei7 (Shiyin)"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Command-R to record a meeting from your microphone, computer audio, or both, capturing Zoom, Meet, or Teams calls without a bot. A live transcript appears while you take notes, and Control-Option-Command-B marks key moments from any app.

- Final transcription runs locally with whisper.cpp and Breeze ASR 25, optional Qwen3-ASR or macOS built-in recognition, and Whisper large-v3-turbo for Japanese and Korean.
- Named speakers save voiceprints on your Mac so later meetings label them automatically.
- Meetings work in English, Chinese, Japanese, Cantonese, and experimental Korean.
- Exports include Markdown, PDF, Word, subtitles, mind-map images, and `.shiyin` bundles.
- An optional MCP server lets Claude Code, Codex, or other tools read your meetings.

Shiyin requires Apple silicon, macOS 26 or later, and 8 GB of RAM. The default model downloads about 1.7 GB on first use, though macOS built-in recognition needs no download. Live transcripts ignore custom vocabulary, so technical terms wait for final transcription. Apple has not notarized the build. Allow the first launch in System Settings, under Privacy & Security.

Audio stays local during recording, transcription, and speaker identification. Summarization sends transcript text and notes to your chosen CLI or API, or stays on your Mac through Ollama or LM Studio. Daily anonymous usage statistics go to the developer unless disabled in Settings. Compared with Granola, Shiyin is open source under AGPL-3.0.
