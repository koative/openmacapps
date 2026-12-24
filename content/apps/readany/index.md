---
name: "ReadAny"
summary: "An e-book reader with highlights, notes, text-to-speech and optional AI chat and semantic search over your library."
category: "Productivity"
tags:
  - ebooks
  - reading
  - annotation
  - local-ai
  - sync
  - cross-platform
  - ebook-reader
alternativeTo:
  - speechify
  - kindle
repository: "https://github.com/codedogQBY/ReadAny"
website: "https://codedogqby.github.io/ReadAny/"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/codedogQBY/ReadAny/blob/main/LICENSE"
download: "https://github.com/codedogQBY/ReadAny/releases/latest"
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - "https://github.com/codedogQBY/ReadAny"
  - "https://github.com/codedogQBY/ReadAny/blob/main/LICENSE"
  - "https://github.com/codedogQBY/ReadAny/releases/latest"
  - "https://codedogqby.github.io/ReadAny/"
assets:
  - path: ./assets/icon.png
    source: "https://raw.githubusercontent.com/codedogQBY/ReadAny/main/packages/app/src-tauri/icons/icon.png"
    credit: "ReadAny Team"
    license: "GPL-3.0-or-later repository asset; app name and icon retained by ReadAny Team"
---

Drag e-books into your library to highlight passages, write Markdown notes, listen with text-to-speech, and ask questions about the text. ReadAny opens EPUB, PDF, MOBI, AZW, AZW3, FB2, FBZ, and CBZ files directly, and converts TXT and UMD books to EPUB on import. It pairs keyword and vector search so you can find ideas by meaning, and tracks reading habits with heatmaps and streaks. Notes export to Markdown, HTML, JSON, Obsidian, or Notion.

Cloud AI chat and translation require your own API key for providers like OpenAI, Claude, Gemini, or DeepSeek, unless you point ReadAny at a local runtime such as Ollama. Unlike Kindle, ReadAny releases its source code under GPL-3.0, though the README notes that official app store versions may be sold for a fee.

You can listen to books using Edge TTS, Browser TTS, or DashScope with adjustable playback speed and background playback. Per-book WebDAV sync transfers changed books individually with retry support and conflict merging. Apple Silicon and Intel disk images ship on GitHub releases, and the project maintains a Homebrew tap.

Embeddings and the vector store stay on your Mac for offline reading, notes, and search. Hosted AI or translation providers, WebDAV sync, and online speech engines connect over the network when you configure them.
