---
name: "Knovum"
summary: "Gathers notes, PDFs, webpages, videos and recordings on a local canvas, then answers questions about them with cited sources."
category: "AI"
tags:
  - knowledge-base
  - research
  - local-first
  - local-ai
  - cross-platform
alternativeTo:
  - gemini-notebook
repository: "https://github.com/madebyzan/knovum"
website: "https://madebyzan.github.io/knovum/"
license: "MIT"
licenseUrl: "https://github.com/madebyzan/knovum/blob/main/LICENSE"
download: "https://github.com/madebyzan/knovum/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/madebyzan/knovum"
  - "https://github.com/madebyzan/knovum/blob/main/LICENSE"
  - "https://github.com/madebyzan/knovum/releases/tag/v0.5.0"
  - "https://madebyzan.github.io/knovum/"
  - "https://support.google.com/notebooklm/answer/16164461"
assets:
  - path: ./assets/icon.png
    source: https://github.com/madebyzan/knovum/blob/main/src-tauri/icons/icon.icns
    credit: Knovum contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Knovum collects research material into Spaces, each an infinite canvas where notes, PDFs, Office files, images, code, recordings and saved webpages sit side by side. Paste a link to save a webpage or a YouTube, Bilibili, TikTok or Vimeo video. Recordings are transcribed on the Mac with timestamps and speaker labels.

Ask a question and a connected model answers from your own material. Each citation points to a page in a PDF, a time range in a recording or a heading in a note, and opens the source at that spot. Citations are tied to the revision they quote, so they detach rather than point at text that has since moved. Gemini Notebook, formerly NotebookLM, also answers from your sources with citations, but it runs in Google's cloud, while Knovum keeps the library on your Mac.

- Search mixes keywords and meaning, using Qwen3 embeddings and LanceDB on your Mac.
- Knowledge objects such as Claim, Evidence, Question and Decision can be linked as supports, contradicts or answers.
- Selections can become new documents, images, videos, subtitles or narration, with a record of the model and inputs used.
- A system-wide dictation shortcut types with a local Whisper model into the app in front.

The library stays on the Mac, and there is no Knovum account or cloud. Answers and generation use a provider you pick, from OpenAI, Anthropic and Gemini to Ollama or any OpenAI-compatible endpoint. Only the context a task needs goes to that provider. Spaces export as JSON Canvas files or as a portable package with their sources and citations.

Version 0.5.0 needs macOS 14 or later and comes as separate Apple silicon and Intel downloads. It is not notarized, so the first launch needs Open Anyway in Privacy and Security settings, and later updates arrive inside the app.
