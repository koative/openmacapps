---
name: "Mythpen"
summary: "Plans and drafts novels with an AI co-writer, keeping characters, world notes, foreshadowing and a timeline beside the chapters."
category: "Writing"
tags:
  - writing
  - ai-writing
  - language-models
  - local-first
  - cross-platform
repository: "https://github.com/niyongsheng/mythpen"
website: "https://mythpen.looplooptech.com"
license: "GPL-3.0"
licenseUrl: "https://github.com/niyongsheng/mythpen/blob/main/LICENSE"
download: "https://github.com/niyongsheng/mythpen/releases/latest"
macos: "11"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/niyongsheng/mythpen"
  - "https://github.com/niyongsheng/mythpen/blob/main/LICENSE"
  - "https://github.com/niyongsheng/mythpen/releases/tag/v0.1.6"
  - "https://mythpen.looplooptech.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/niyongsheng/mythpen/blob/main/src-tauri/icons/icon.png
    credit: Mythpen contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Mythpen is a desktop workspace for writing a novel with a language model at your side. Each book keeps its chapters together with the material a long story needs to stay consistent: characters and how they relate, world-building notes, foreshadowing you still have to pay off, and a timeline of events.

The assistant works in two ways. Writing mode walks you through a guided six-step workflow, while Collab mode treats the model as a co-writer on the chapter in front of you. It connects to OpenAI, Claude or any OpenAI-compatible service with your own key.

- Book import reads an existing TXT or EPUB file, splits it into volumes and chapters, and fills in characters, world notes, timeline and foreshadowing from the text.
- A payoff board plans reveals and comebacks on a kanban board, aimed at web-fiction genres that depend on them.
- The editor saves chapters as you type and takes the usual shortcuts for bold, italic and underline.

Projects are stored in an SQLite database in a hidden folder in your home directory, so nothing goes to a cloud service apart from the requests you send to your model provider. The interface comes in 11 languages, among them English, Simplified and Traditional Chinese, Japanese, Korean, French, German and Spanish.

The Mac build is for Apple silicon only, and version 0.1.6 is ad-hoc signed rather than notarized, so the first launch needs Open Anyway in System Settings → Privacy & Security. The project is young, with its first release in mid-2026.
