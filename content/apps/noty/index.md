---
name: "Noty"
summary: "Sticky notes that tuck into a slim tab on the screen edge and fan out as a deck when the pointer reaches it."
category: "Productivity"
tags:
  - notes
  - desktop
  - keyboard-shortcuts
  - automation
  - note-taking
alternativeTo:
  - sticky-notes
repository: https://github.com/aimen08/noty
website: https://noty-sepia.vercel.app
license: "MIT"
licenseUrl: https://github.com/aimen08/noty/blob/main/LICENSE
download: https://github.com/aimen08/noty/releases
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/aimen08/noty
  - https://github.com/aimen08/noty/blob/main/LICENSE
  - https://github.com/aimen08/noty/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/aimen08/noty/main/Resources/AppIcon.icns
    credit: "Aymen Hamza"
    license: "MIT (repository license); upstream project asset"
---

Move your pointer to the screen edge and your sticky notes fan out as vertical tabs from a slim pill. Click a tab to open it beside the deck, drag a tab to reorder it, or drag an open note by its tab-gutter to float it across displays. Compared with Microsoft Sticky Notes, Noty is open source under the MIT license and stays local by default.

- Global shortcuts like `⌥⌘N` for a new note and `⇧⌘Space` for quick capture require no Accessibility permission and can be rebound.
- Inline Markdown supports headings, highlights, fenced code blocks with syntax highlighting, and checkbox tasks.
- A `noty://` URL scheme accepts commands from Shortcuts, Raycast, Alfred, or a terminal without running URL text as code.
- All Notes offers search, projects, tags, batch edits, a note wall, and a 30-day Trash.
- Option-dragging the pill moves the deck to any edge or display, with labelled tabs or color chips.

Noty builds for both Apple silicon and Intel Macs, and you can install it via a Homebrew tap as well. It is ad-hoc signed, so the first launch needs right-click and Open. Updates arrive in-app.

Notes stay on your Mac by default, with encrypted note bodies per the repository description. Optional iCloud Drive sync starts off.
