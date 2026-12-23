---
name: "HuiYi"
summary: "Transcribes and translates meetings live from system audio, labels speakers and drafts the notes."
category: "AI"
tags:
  - meetings
  - transcription
  - translation
  - speech-to-text
  - local-ai
  - cross-platform
alternativeTo:
  - granola
  - otter-ai
repository: "https://github.com/LingyiChen-AI/huiyi"
website: "https://huiyi.cturing.cn/"
license: "Apache-2.0"
licenseUrl: "https://github.com/LingyiChen-AI/huiyi/blob/main/LICENSE"
download: "https://github.com/LingyiChen-AI/huiyi/releases/latest"
freeDownload: true
macos: "14.2"
arch: both
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/LingyiChen-AI/huiyi"
  - "https://github.com/LingyiChen-AI/huiyi/blob/main/LICENSE"
  - "https://github.com/LingyiChen-AI/huiyi/releases/tag/v0.8.3"
  - "https://huiyi.cturing.cn/"
  - "https://github.com/LingyiChen-AI/huiyi/blob/main/NOTICE"
assets:
  - path: ./assets/icon.png
    source: https://github.com/LingyiChen-AI/huiyi/releases/download/v0.8.3/HuiYi-mac-arm64.dmg
    credit: HuiYi contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

HuiYi listens to a call through the Mac's own audio and shows captions as people speak, with a translation beside them. It records the system sound and your microphone together, so Zoom, Teams or a browser tab works without a bot joining and without an audio driver. Afterwards you get a transcript split by speaker and a set of notes.

- Speech recognition runs on the Mac with SenseVoice or Whisper models, after a download of about 260 MB.
- Recurring speakers can be enrolled so their names appear in later meetings.
- Notes follow templates you can edit, and each point links back to its time in the transcript.
- Transcripts export as Word, Markdown, text or subtitle files.
- Audio and video files can be imported.

Granola and Otter.ai rely on cloud services for transcription. HuiYi can keep the audio on your Mac. Text is a different matter: translation goes to services such as Google or Bing, and notes need an AI provider. For notes you add your own API key or point the app at a local Ollama model.

Holding the right Option key speaks a translation of your words into the call. That feature needs the free BlackHole audio driver.

There are builds for Apple silicon and Intel, both for macOS 14.2 or later. They are signed with the project's own certificate and not notarized, so macOS blocks the first launch until you choose Open Anyway in Privacy & Security.
