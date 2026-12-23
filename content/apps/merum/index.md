---
name: "Merum"
summary: "Shows plain-text notes over any app with a shortcut and turns whatever you paste into text."
category: "Productivity"
tags:
  - "note-taking"
  - "notes"
  - "plain-text"
  - "keyboard-shortcuts"
  - "icloud"
repository: "https://github.com/geragarazagh/merum"
website: "https://geragaraza.com/apps/merum/"
license: "MIT"
licenseUrl: "https://github.com/geragarazagh/merum/blob/main/LICENSE"
download: "https://github.com/geragarazagh/merum/releases/latest"
freeDownload: true
macos: "13"
arch: "apple-silicon"
notarized: true
homebrew: "geragarazagh/tap/merum"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/geragarazagh/merum"
  - "https://github.com/geragarazagh/merum/releases/tag/v0.9"
  - "https://geragaraza.com/apps/merum/"
  - "https://github.com/geragarazagh/merum/blob/main/README.md"
  - "https://github.com/geragarazagh/merum/blob/main/AGENTS.md"
  - "https://github.com/geragarazagh/merum/blob/main/skills/merum/SKILL.md"
  - "https://github.com/geragarazagh/merum/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/geragarazagh/merum/releases/download/v0.9/Merum.dmg", "credit": "Merum contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

One shortcut brings Merum up over whatever you are doing, already on the note you had open last. Press it again and the window is gone. Notes are plain text, with no formatting, folders or attachments to manage.

Paste is where it differs from other small note apps. Styled text loses its styling. A copied file becomes its path. A screenshot on the clipboard becomes the words in it, recognized on the Mac.

- New notes name themselves First Note, Second Note and so on until you rename them.
- Notes can be pinned, and sorted by hand, title or date.
- One undo history covers typing and whole notes, including a deleted one.
- The window can stay above others, and text size is adjustable.
- `merum-cli` lists, searches, creates and edits notes from Terminal.

Mind one design choice: there is no Trash. A deleted note can be restored with Undo while the app is running, and quitting ends that history. A note you leave empty disappears by itself.

Notes sync through your own iCloud account with the iPhone and iPad version, which is on the App Store. If two devices change the same passage, both versions are kept. Without iCloud everything still works on the Mac, where each note is a text file in the app's support folder.

Merum aims to feel equally quick with a very long note and a short one. Version 0.9 needs an Apple silicon Mac with macOS 13 or later, and the build is signed and notarized.
