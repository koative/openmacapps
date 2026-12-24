---
name: "EdgeMark"
summary: "A Markdown notes panel that slides in from the edge of the screen and keeps every note as a plain file on disk."
category: "Productivity"
tags:
  - notes
  - markdown
  - keyboard-shortcuts
  - local-first
  - note-taking
repository: https://github.com/Ender-Wang/EdgeMark
website: https://github.com/Ender-Wang/EdgeMark
license: GPL-3.0
licenseUrl: https://github.com/Ender-Wang/EdgeMark/blob/main/LICENSE
download: https://github.com/Ender-Wang/EdgeMark/releases
arch: both
notarized: false
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/Ender-Wang/EdgeMark
  - https://github.com/Ender-Wang/EdgeMark/blob/main/LICENSE
  - https://github.com/Ender-Wang/EdgeMark/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/Ender-Wang/EdgeMark/main/EdgeMark/Assets.xcassets/AppIcon.appiconset/EdgeMark_icon_256x256.png
    credit: "Ender Wang and EdgeMark contributors"
    license: "GPL-3.0 repository asset; EdgeMark name and icon retained by the project"
---

Push the pointer to the outer screen edge, or press Ctrl+Shift+Space, and a full-height notes panel slides over any app, Space, or full-screen window. Pin it open with Cmd+P while you copy text back and forth, or leave auto-hide on.

- Notes stay as plain `.md` files with no injected headers; metadata lives in `.edgemark/meta.json` so other editors can share the folder.
- The TextKit 2 editor formats Markdown without JavaScript or WebKit, supporting tables, task lists, slash commands, LaTeX, and pasted images stored beside each note.
- Nested folders, color tags, tag-filtered search, and Quick Look via Space help organize files. Deleted notes sit in Trash with 30-day auto-purge.
- Switch between multiple note folders from the menu bar or Settings. Edits auto-save after one second, and external changes prompt on conflicts.
- Copy selections as plain text, Markdown, or rich text, and pick Default, Column, or Card views.

Releases provide separate Apple silicon and Intel DMGs plus a Homebrew cask. Because the builds are unsigned, the README instructs you to clear the quarantine flag with `xattr -cr /Applications/EdgeMark.app`.

Liquid Glass turns on by default on macOS 26 or later, while macOS 15.7 uses the Classic design. EdgeMark checks GitHub Releases every 24 hours for updates, verifies SHA256 checksums, and can install and restart itself.
