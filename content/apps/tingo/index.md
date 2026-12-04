---
name: "Tingo"
summary: "Records calls with your microphone, transcribes them on the Mac and has an LLM you pick write minutes linked to the recording."
category: "Productivity"
tags:
  - meetings
  - transcription
  - local-ai
  - speech-to-text
  - local-first
alternativeTo:
  - granola
  - otter-ai
  - fireflies-ai
repository: "https://github.com/tancheng33/tingo"
website: "https://tancheng33.github.io/tingo/en.html"
license: "MIT"
licenseUrl: "https://github.com/tancheng33/tingo/blob/main/LICENSE"
download: "https://github.com/tancheng33/tingo/releases/latest"
macos: "13"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/tancheng33/tingo"
  - "https://github.com/tancheng33/tingo/blob/main/LICENSE"
  - "https://github.com/tancheng33/tingo/releases/tag/v0.6.1"
  - "https://tancheng33.github.io/tingo/en.html"
assets:
  - path: ./assets/icon.png
    source: https://github.com/tancheng33/tingo/releases/download/v0.6.1/Tingo_0.6.1_aarch64.dmg
    credit: Tingo contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Tingo records a Zoom, Teams, Google Meet, Tencent Meeting or Feishu call together with your microphone, turns it into a transcript on the Mac and hands the text to a language model you choose for the minutes. Each line of the minutes carries a timestamp, and a click plays that second of the recording.

Speech recognition and speaker separation run locally. SenseVoice covers English, Japanese, Korean, Cantonese and mixed-language meetings, Paraformer and Fun-ASR-Nano handle Chinese, and Apple's own recognizer is an option on macOS 26. The minutes come from OpenAI, Claude, Gemini, DeepSeek, Qwen, any OpenAI-compatible API or a local Ollama model, which keeps everything offline.

- Live minutes are drafted every two minutes while the call runs.
- Cause-and-effect meetings get a fishbone diagram whose branches link to the quotes behind them, and branches with no supporting quote are flagged.
- Search covers every transcript and jumps to the matching second.
- Exports go to PDF, Word, SRT, Markdown, Obsidian notes and Feishu, DingTalk or WeCom group bots.

Granola and Otter.ai write meeting notes in their own cloud services. Tingo keeps audio and transcripts in a folder on your Mac and leaves only the minutes step to a model you connect.

The interface is in English and Chinese. Tingo needs an Apple silicon Mac with macOS 13 or later, and macOS 15 to capture system audio. The first launch downloads a speech model of a few hundred megabytes. Version 0.6.1 is signed and notarized.
