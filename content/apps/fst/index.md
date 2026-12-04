---
name: "Fst"
summary: "Edits single text files with syntax highlighting, themes and adjustable font size, line numbers and wrapping."
category: "Writing"
tags:
  - text-editor
  - plain-text
  - syntax-highlighting
alternativeTo:
  - notepad
repository: "https://github.com/mikker/Fst"
website: "https://github.com/mikker/Fst"
license: "MIT"
licenseUrl: "https://github.com/mikker/Fst/blob/main/LICENSE"
download: "https://github.com/mikker/Fst/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-11-08"
icon: "./assets/icon.png"
sources:
  - "https://github.com/mikker/Fst"
  - "https://github.com/mikker/Fst/blob/main/LICENSE"
  - "https://github.com/mikker/Fst/releases"
  - "https://raw.githubusercontent.com/mikker/Fst/main/README.md"
  - "https://raw.githubusercontent.com/mikker/Fst/main/CHANGELOG.md"
  - "https://github.com/mikker/Fst/releases/tag/v0.2"
  - https://apps.microsoft.com/detail/9msmlrh6lzf3
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/mikker/Fst/releases/download/v0.2/Fst.app.zip"
    credit: "Mikkel Malmberg"
    license: "MIT; upstream app icon, trademarks retained"
---

Fst opens a single text file, highlights its syntax, and lets you edit and save it. Beyond themes, its README promises little more than that.

- Font size changes from the View menu or with Command-Plus, Command-Minus and Command-0.
- Settings and the View menu toggle line wrapping and line numbers, and Settings also holds the line height.
- Save As takes any file name without adding an extension, and documents save only when you ask.
- Make Fst the Default Editor sets it as the default app for code files, and since version 0.2 it also covers .ts files, which macOS otherwise treats as video.

Microsoft Notepad covers the same quick edits on Windows only and shows code as plain text, while Fst colours the syntax of code files on the Mac.

Fst needs macOS 14 or later. Version 0.2, released in October 2026, is a Universal app for Apple silicon and Intel, signed with a Developer ID and notarized. You can download the ZIP from GitHub or install it with Homebrew from the developer's tap.
