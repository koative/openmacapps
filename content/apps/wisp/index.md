---
name: "Wisp"
summary: "Menu bar scratchpad that opens with one keypress and evaluates inline maths, unit conversions and percentages."
category: "Productivity"
tags:
  - menu-bar
  - notes
  - keyboard
repository: "https://github.com/sulemaanhamza/wisp"
website: "https://sulemaanhamza.github.io/wisp-landing/"
license: "MIT"
licenseUrl: "https://github.com/sulemaanhamza/wisp/blob/main/LICENSE"
download: "https://github.com/sulemaanhamza/wisp/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/sulemaanhamza/wisp"
  - "https://github.com/sulemaanhamza/wisp/blob/main/LICENSE"
  - "https://github.com/sulemaanhamza/wisp/releases/tag/v0.1.46"
  - "https://sulemaanhamza.github.io/wisp-landing/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/sulemaanhamza/wisp/main/scripts/AppIcon.icns"
    credit: "Wisp contributors"
    license: "MIT; upstream app icon (converted from AppIcon.icns), trademarks retained"
---

Press ⌥Space from any app to summon a note panel, type what you need, and press Esc to hide it. Wisp saves your note as plain Markdown at `~/Library/Application Support/Wisp/scratchpad.md` and keeps about two months of local version history. You can point it at any folder, such as one in iCloud Drive, Dropbox, or Syncthing, or a folder inside an Obsidian vault.

The hotkey is rebindable, and ⌘/ opens the shortcut sheet. You can cycle light, dark, and system appearance, pick from serif and sans fonts, and open the panel on whichever display holds your pointer.

- End a line with `=` for inline math, unit conversions, rates, and percentages, such as `5 km in mi =`; press Tab to insert the answer.
- Start a line with "Remind me" to schedule a notification; clicking it reopens Wisp on that line.
- Nest lists with Tab and ⇧Tab, add `- [ ]` checklists, headings, code blocks, dividers, and emoji shortcodes.
- Press ⇧⌘↩ to archive the note into `Inbox/` and clear the pad, or ⌘F to search.

Wisp requires macOS 13 or later on Apple silicon or Intel. It is not signed with an Apple Developer ID, so a direct download needs approval under Privacy & Security or `xattr -d com.apple.quarantine`. Homebrew skips that step. Wisp downloads new versions in the background, and if a note cannot be read at launch, it waits without overwriting the file.
