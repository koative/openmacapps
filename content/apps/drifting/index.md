---
name: "Drifting"
summary: "Novel-writing app that keeps a book as Markdown chapters with characters, storylines and research, plus an optional AI agent."
category: "Writing"
tags:
  - writing
  - markdown
  - local-first
  - ai-writing
  - cross-platform
alternativeTo: ["scrivener"]
repository: "https://github.com/chihumyum/Drifting"
website: "https://drifting.cc/"
license: "AGPL-3.0-or-later"
licenseUrl: "https://github.com/chihumyum/Drifting/blob/main/LICENSE"
download: "https://github.com/chihumyum/Drifting/releases/latest"
macos: "13"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/chihumyum/Drifting"
  - "https://github.com/chihumyum/Drifting/blob/main/LICENSE"
  - "https://github.com/chihumyum/Drifting/releases/tag/v0.1.0-alpha.15"
  - "https://github.com/chihumyum/Drifting/blob/main/KNOWN_ISSUES.md"
  - "https://drifting.cc/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/chihumyum/Drifting/blob/main/src/assets/icon.icns
    credit: Drifting contributors
    license: AGPL-3.0-or-later; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Drifting holds a novel as a project of chapters that you type like a Markdown document: `#` starts a heading, `*` italics, `>` a quote. Every project is also a folder of Markdown files on disk, so a chapter edited in Obsidian or another text editor merges back into the book.

Around the prose sits the scaffolding of a writing studio.

- Ideas hold fragments until you turn them into a chapter or an element.
- Elements cover characters, places, objects and lore. Patches record how one changes at a given passage, and typed relations link elements, chapters and storylines.
- Storylines, a timeline in book order or story time, and a plot grid per chapter track the structure.
- Materials keep research notes, images and PDFs, and you can comment on a region of an image.
- Word counts, daily goals, streaks and history snapshots follow your progress.

The book exports as EPUB, PDF or Word, and imports `.md`, `.txt` and `.docx` files. An AI agent can read, search and edit the whole project with your own DeepSeek, Anthropic or OpenAI key, and its edits are marked and can be undone. Writing never requires it. Everything is stored locally and works offline; an optional account adds sync between computers, which is not end-to-end encrypted.

Scrivener builds a manuscript from sections, an outline and research in the same way. Drifting adds the agent and stores chapters as plain Markdown files rather than a Scrivener project package.

The project is in early development, at version 0.1.0-alpha.15, so keep separate copies of manuscripts that matter. The Mac build runs on Apple silicon with macOS 13 or later, is signed and notarized, and tells you when an update is out. The interface comes in English, Chinese, Japanese, Korean, Spanish, German, French and Portuguese.
