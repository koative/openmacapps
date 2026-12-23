---
name: "0xTerm"
summary: "Combines a terminal with a file tree, folder search and a small editor in one window."
category: "Developer tools"
tags:
  - terminal
  - terminal-emulator
  - editor
  - search
alternativeTo:
  - terminal
repository: "https://github.com/allocmemory/0xTerm"
website: "https://0xterm.org"
license: "GPL-3.0"
licenseUrl: "https://github.com/allocmemory/0xTerm/blob/main/LICENSE"
download: "https://github.com/allocmemory/0xTerm/releases/latest"
freeDownload: true
macos: "13"
arch: apple-silicon
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/allocmemory/0xTerm"
  - "https://github.com/allocmemory/0xTerm/blob/main/LICENSE"
  - "https://github.com/allocmemory/0xTerm/releases/tag/v0.5.0"
  - "https://0xterm.org"
assets:
  - path: ./assets/icon.png
    source: https://github.com/allocmemory/0xTerm/releases/download/v0.5.0/0xTerm-0.5.0.dmg
    credit: 0xTerm contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

0xTerm runs your shell in one pane and shows the files around it in another. Change directory and the file tree follows. Click a file to read or edit it beside the prompt, and drag one onto the terminal to type its path.

Apple's Terminal stops at tabs and a prompt. 0xTerm adds the steps that usually send you to Finder or an editor:

- Search the whole folder and open a hit at its line.
- Command-click a path with a line number in the output to jump there.
- Edit with syntax highlighting, find and replace, and a warning if the file changed on disk.
- Read Markdown as a formatted page, including Mermaid diagrams.

Panes split to the right or downward, and tabs take the name of the job that is running. Text is drawn on the graphics chip through Metal. Files that are not UTF-8 open read-only, so saving cannot damage them.

Settings live in one TOML file that reloads as soon as you save it. A Settings window covers the common ones, among them the font, shell, theme and app icon.

There is no account, no AI and no cloud part. The second time you open it, 0xTerm asks whether it may check for updates.

It needs macOS 13 or later on Apple silicon. The app is notarized, and an Intel build is not offered. The first public version came out in autumn 2026, so expect changes from one release to the next.
