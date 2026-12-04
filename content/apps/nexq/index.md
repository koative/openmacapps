---
name: "NexQ"
summary: "Transcribes both sides of a call live and answers questions from your notes, with local or cloud speech and AI models."
category: "AI"
tags:
  - meetings
  - transcription
  - speech-to-text
  - local-ai
  - cross-platform
alternativeTo: ["granola", "cluely"]
repository: "https://github.com/naxhq/NexQ"
website: "https://getnexq.com"
license: "MIT"
licenseUrl: "https://github.com/naxhq/NexQ/blob/main/LICENSE"
download: "https://github.com/naxhq/NexQ/releases/latest"
macos: "11"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/naxhq/NexQ"
  - "https://github.com/naxhq/NexQ/blob/main/LICENSE"
  - "https://github.com/naxhq/NexQ/releases/tag/v3.3.0"
  - "https://getnexq.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/naxhq/NexQ/blob/main/src-tauri/icons/icon.icns
    credit: NexQ contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

NexQ records your microphone and the call audio as two separate streams and writes a live transcript labelled You and Them. When someone asks a question, press one key, or turn on Auto-Answer, and an answer streams in based on your notes, slides and files. Nothing joins the call as a bot.

Since version 3.0 the app opens on workspaces, one per client, class or project. Each keeps its own meetings, files, instructions and memory, and Keep separate walls one off from the rest.

- Workspace chat answers questions across past meetings and documents, with links back to the moment a point came up.
- Talking points scroll along as you speak and tick off what you have covered.
- Live notes and a short brief of what the workspace already knows are both off until you turn them on.
- Memory suggests people, decisions and open items after a meeting, and saves them only when you agree.

Speech-to-text can run on the Mac with the downloadable Parakeet model, or through Deepgram, Groq and ten other engines, each side in its own language. Answers come from one of ten model providers, local models, or an existing Claude or ChatGPT subscription. There is no NexQ account.

Granola also transcribes calls without a bot, but runs on its own cloud service with an account. NexQ can run fully offline and lets you pick each engine. An optional setting keeps the overlay out of screen shares and recordings. Recording is off until you turn it on, and the README asks you to get consent where the law requires it.

Version 3.3.0 for macOS is a beta for Apple silicon that declares macOS 11 as its minimum. It is not notarized, so you clear the quarantine flag once before the first launch. Capturing system audio needs macOS 14.2 or later.
