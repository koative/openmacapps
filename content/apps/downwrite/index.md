---
name: "Downwrite"
summary: "Edits Markdown files with the syntax hidden while you read and shown again wherever the cursor sits."
category: "Writing"
tags:
  - markdown-editor
  - markdown
  - writing
  - text-editor
  - diagrams
alternativeTo:
  - typora
repository: "https://github.com/derrickwheals/downwrite"
website: "https://github.com/derrickwheals/downwrite"
license: "GPL-3.0"
licenseUrl: "https://github.com/derrickwheals/downwrite/blob/main/LICENSE"
download: "https://github.com/derrickwheals/downwrite/releases/latest"
macos: "26"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/derrickwheals/downwrite"
  - "https://github.com/derrickwheals/downwrite/blob/main/LICENSE"
  - "https://github.com/derrickwheals/downwrite/releases/tag/v0.9.7"
  - "https://typora.io"
assets:
  - path: ./assets/icon.png
    source: https://github.com/derrickwheals/downwrite/blob/main/Packaging/AppIcon.icns
    credit: Derrick Wheals
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Downwrite opens Markdown files in a window where the syntax hides while you read and comes back when the cursor reaches it. Click into a bold word and its asterisks fade in; move on and the line returns to plain typography.

- Tables appear as a grid you type into. Tab moves to the next cell and adds a row from the last one.
- Fenced Mermaid blocks render as diagrams, and the Mermaid engine is bundled so they work offline.
- A sidebar lists the headings for jumping around, and headings or long list items fold away.
- A source view shows the raw Markdown in a monospaced font when you want every character.
- Pasted or dropped images are saved to an assets folder beside the file and linked in the text.
- Colour themes include Catppuccin and Radix, and you can import VS Code theme files.

It is a proper document app. Tabs, Versions, autosave, Open Recent and full undo all work the way other Mac apps handle them, and Find covers the whole file. If another program changes the open file while you have no unsaved edits, Downwrite reloads it within about a second. Line endings and encodings such as UTF-16 and Windows-1252 survive a save.

Typora also hides Markdown marks as you type, but it is a closed, paid app that runs on Windows and Linux too. Downwrite is a Mac-only GPL-3.0 project, and Settings can make it the default app for .md files.

The download is a disk image for Apple silicon that needs macOS 26 or later. It is ad-hoc signed rather than notarized, so the first launch has to be allowed in Privacy and Security settings.
