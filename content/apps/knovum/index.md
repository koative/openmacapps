---
name: "Knovum"
summary: "Local-first knowledge workspace with on-device transcription, cited AI answers over your notes and PDFs, and one infinite canvas."
category: "Productivity"
tags:
  - notes
  - knowledge-base
  - local-first
  - transcription
  - pdf
  - canvas
  - ai
repository: "https://github.com/madebyzan/knovum"
website: "https://github.com/madebyzan/knovum"
license: "MIT"
licenseUrl: "https://github.com/madebyzan/knovum/blob/main/LICENSE"
download: "https://github.com/madebyzan/knovum/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-05"
verified: "2026-12-05"
icon: "./assets/icon.png"
screenshots:
  - src: "./assets/screenshot.png"
    alt: "Knovum canvas with document cards, a PDF and an AI answer panel citing its sources."
    source: "https://github.com/madebyzan/knovum/blob/main/docs/assets/readme/showcase.png"
    credit: "Knovum contributors"
sources:
  - "https://github.com/madebyzan/knovum"
  - "https://github.com/madebyzan/knovum/blob/main/LICENSE"
  - "https://github.com/madebyzan/knovum/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/madebyzan/knovum/blob/main/src-tauri/icons/icon.png"
    credit: "Knovum contributors"
    license: "MIT"
  - path: "./assets/screenshot.png"
    source: "https://github.com/madebyzan/knovum/blob/main/docs/assets/readme/showcase.png"
    credit: "Knovum contributors"
    license: "MIT"
---

Knovum is a Tauri 2 desktop app for people whose knowledge is scattered across notes, PDFs and recordings. Everything lives on one infinite canvas in local libraries stored in SQLite, and the AI features run on the machine, speech-to-text through whisper.cpp and Qwen3-ASR, embeddings through a small local model, so material never has to be uploaded for answers to come back with citations to the exact note, PDF page or transcript segment.

The macOS build needs macOS 14 or later and ships universal for Apple silicon and Intel. It is not notarized, the installers are signed with minisign for the built-in updater instead, so the first launch has to be allowed in System Settings. Downloads are free from GitHub releases under the MIT license, with no account and no telemetry beyond a single app-start ping per day that can be switched off.

It suits people who want transcripts, document reading and AI retrieval in one local app rather than in a cloud notebook. A loopback MCP server can also expose the library to desktop AI clients, bound to 127.0.0.1 with a per-session token.
