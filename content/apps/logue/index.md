---
name: "Logue"
summary: "A local-first workspace for documents, tasks and recorded meetings, with on-device transcription and an AI agent."
category: "Productivity"
tags:
  - notes
  - tasks
  - meetings
  - transcription
  - local-ai
  - local-first
  - knowledge-base
alternativeTo:
  - notion
repository: https://github.com/bitwize-ai/Logue
website: https://bitwize.ai
license: "MIT"
licenseUrl: https://github.com/bitwize-ai/Logue/blob/main/LICENSE
download: https://github.com/bitwize-ai/Logue/releases
macos: "26"
arch: apple-silicon
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/bitwize-ai/Logue
  - https://github.com/bitwize-ai/Logue/blob/main/LICENSE
  - https://github.com/bitwize-ai/Logue/releases/tag/v1.1.0
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/bitwize-ai/Logue/main/Logue/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: "Bitwize"
    license: "MIT repository asset; trademarks retained"
---

Write documents, track tasks, and record meetings in one local Mac workspace that transcribes audio and runs an AI assistant on your machine. If you have used Notion, the workspace shape is similar, except Logue runs on-device with no account required.

- Nested spaces hold a block editor, typed properties, inverse relations, wiki links with backlinks, a graph, and saved filtered views.
- ScreenCaptureKit records mic and system audio without a meeting bot, SpeechTranscriber handles real-time transcription, and FluidAudio's Sortformer separates speakers; Logue also drafts minutes and extracts tasks.
- One agent spans the main window, a floating Command Center pill, an inline assistant (`⌘⌃I`), and an optional Chrome extension.
- AES-256-GCM encrypts meetings, audio, transcripts, and documents on disk, or you can switch documents to plain `.md` files in `~/Logue`.
- Natural-language entry creates tasks, and `⌘K` search, `⌘P` quick open, and FTS5 cover transcripts and documents.

Logue requires macOS 26.0 (Tahoe) or later on Apple Silicon (M1 or newer). Building from source requires Xcode 26+, XcodeGen, and the Metal toolchain for MLX. Releases are Developer ID signed and notarized with Hardened Runtime, though the app is not sandboxed so macOS grants Accessibility access for hotkeys and inline editing.

The loopback bridge for the Chrome extension listens locally by default and can be toggled off in Settings. Network calls are limited to model downloads, Sparkle update checks, and opt-in web search or external AI providers, with API keys stored in macOS Keychain.
