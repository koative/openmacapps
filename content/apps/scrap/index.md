---
name: "scrap"
summary: "Keeps a fixed set of Markdown scratch pads in the menu bar, switched with Command-number keys and searched across all pads."
category: "Writing"
tags:
  - notes
  - markdown
  - menu-bar
  - keyboard
  - local-first
repository: "https://github.com/Anubhavdxt/scrap"
website: "https://github.com/Anubhavdxt/scrap"
license: "MIT"
licenseUrl: "https://github.com/Anubhavdxt/scrap/blob/main/LICENSE"
download: "https://github.com/Anubhavdxt/scrap/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Anubhavdxt/scrap"
  - "https://github.com/Anubhavdxt/scrap/blob/main/LICENSE"
  - "https://github.com/Anubhavdxt/scrap/releases/tag/v0.4.1"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Anubhavdxt/scrap/blob/main/Resources/AppIcon.icns
    credit: scrap contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

scrap is a small set of scratch pads for text you need for a few minutes or a few days. Press Control-Option-Space and a popover drops from the menu bar with seven numbered pads by default. Command-1 to Command-9 switch between them, and Command-K searches the text of every pad, forgiving a typo.

Each pad is a plain Markdown file, `1.md` to `7.md`, in a folder you choose, iCloud Drive by default. You need no account. If sync leaves a conflicting copy, scrap keeps both.

- Markdown is styled as you type, and the marks hide except on the line you are editing.
- Option-Command-R shows the raw text with every mark visible.
- Tasks and smart bullets flip between open and done when you click them.
- Nine themes in light and dark, coloured code blocks, and colour codes shown as chips.

The popover can be dragged out into a resizable window and pinned above other windows. A command-line tool adds text from the shell, such as `scrap add "buy milk"` or piped clipboard contents to a given pad.

Tot inspired it. scrap keeps the fixed numbered pads and leaves out any paid tier. It needs macOS 14 or later and ships as a Universal build for Apple silicon and Intel. The release download is ad-hoc signed and not notarized, so it asks for Open Anyway on first launch. The developer's Homebrew formula installs the same build without that prompt.
