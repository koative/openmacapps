---
name: "Pagekin"
summary: "A desktop workspace for planning, drafting and revising long-form fiction with AI models you configure yourself."
category: "Writing"
tags:
  - language-models
  - model-providers
  - cross-platform
repository: "https://github.com/EthanYoQ/Pagekin"
website: "https://github.com/EthanYoQ/Pagekin"
license: "GPL-3.0"
licenseUrl: "https://github.com/EthanYoQ/Pagekin/blob/master/LICENSE"
download: "https://github.com/EthanYoQ/Pagekin/releases/latest"
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - "https://github.com/EthanYoQ/Pagekin"
  - "https://github.com/EthanYoQ/Pagekin/blob/master/LICENSE"
  - "https://github.com/EthanYoQ/Pagekin/releases/latest"
  - "https://github.com/EthanYoQ/Pagekin/blob/master/README_en.md"
assets:
  - path: ./assets/icon.png
    source: "https://raw.githubusercontent.com/EthanYoQ/Pagekin/master/build/icon.png"
    credit: "EthanYoQ and Pagekin contributors"
    license: "GPL-3.0 repository asset; app name and icon retained by EthanYoQ and Pagekin contributors"
---

Plan a novel chapter by chapter instead of pasting an entire manuscript into one chat thread. Pagekin, formerly AI Novel Writer, moves your project from settings and blueprints through drafting, review, and revision, keeping everything in a local folder and SQLite database.

Pagekin includes no built-in model. You connect a local Ollama server or a hosted API for OpenAI, Gemini, DeepSeek, or Anthropic protocols. You can import an existing `.txt`, `.md`, or `.epub` manuscript to continue writing.

- Each chapter assembles context from its blueprint, character timeline, world notes, earlier summaries, previous chapter text, and due foreshadowing threads.
- Blueprints accept a start point, end point, viewpoint character, and avoid rules that the review step checks against the draft.
- Revisions compare paragraphs against the original instead of overwriting your text.
- Separate disk images ship for Apple silicon and Intel Macs.

The macOS build is ad-hoc signed. Because it lacks notarization, Gatekeeper may block its first launch, so confirm the download came from the official GitHub release before opening it. Opening a project in 1.5.6 upgrades its data permanently so 1.5.5 and older cannot open it, and those older versions sent your local folder path during direct revision. Cloud models receive relevant passages and settings during generation, while WebDAV backups upload archives when you run them. An optional improvement program, offered only in the Chinese interface, sends anonymous weekly usage stats without your text, paths, or API keys.
