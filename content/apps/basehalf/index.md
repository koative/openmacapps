---
name: "BaseHalf"
summary: "Opens a folder as a canvas of file cards and links them for Claude Code or Codex, as a whiteboard, mind map or AI notebook."
category: "AI"
tags:
  - whiteboard
  - notes
  - markdown
  - coding-agents
  - agents
  - local-first
alternativeTo:
  - xmind
repository: "https://github.com/Pointa-Labs/basehalf"
website: "https://basehalf.com"
license: "Apache-2.0"
licenseUrl: "https://github.com/Pointa-Labs/basehalf/blob/main/LICENSE"
download: "https://github.com/Pointa-Labs/basehalf/releases/latest"
macos: "12"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Pointa-Labs/basehalf"
  - "https://github.com/Pointa-Labs/basehalf/blob/main/LICENSE"
  - "https://github.com/Pointa-Labs/basehalf/releases/tag/v0.7.2"
  - "https://basehalf.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Pointa-Labs/basehalf/blob/main/resources/darwin/code.icns
    credit: BaseHalf contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

BaseHalf turns a folder you already have into a canvas. Every file in it becomes a card, and a line you draw between two cards says that one builds on the other. Claude Code, Codex and other agents you already use work beside the canvas on the same files. When you select cards and ask about "this", the agent knows which ones you mean.

The same canvas serves several jobs:

- A whiteboard, where you lay scraps out as cards, move them until the problem takes shape, and ask about only the part that matters.
- A mind map, where pulling a line from a note creates the next connected note, and Tidy Canvas lays the branches out.
- A notebook, with papers, PDFs and e-books as cards, so an agent's answers name the note or page they come from.
- A studio that generates video, images and sound from connected frames and shot notes, using your own keys with 16 providers.

Connections are saved as plain text inside the notes, so an agent can follow a branch the way you do. Everything stays an ordinary folder of Markdown and other files, with no account and no server of its own. Xmind saves a map as a document of its own; in BaseHalf the map is the folder, and each branch is a file. Requests to video and image providers go straight from your computer.

BaseHalf is built on the open-source code of VS Code, whose file browser, Git, search and terminals it keeps. It needs macOS 12 or later on an Apple silicon Mac. Version 0.7.2 is ad-hoc signed and not notarized, so macOS may refuse the first launch until you allow it in System Settings.
