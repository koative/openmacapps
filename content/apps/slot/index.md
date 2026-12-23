---
name: "Slot"
summary: "Inserts saved text into any app from a floating grid you open with a keyboard shortcut."
category: "Productivity"
tags:
  - snippets
  - text-editor
  - clipboard
  - keyboard-shortcuts
  - menu-bar
alternativeTo:
  - textexpander
repository: "https://github.com/xiray/slot"
website: "https://github.com/xiray/slot"
license: "MIT"
licenseUrl: "https://github.com/xiray/slot/blob/main/LICENSE"
download: "https://github.com/xiray/slot/releases/latest"
freeDownload: true
macos: "13"
arch: apple-silicon
notarized: false
homebrew: xiray/tap/slot
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/xiray/slot"
  - "https://github.com/xiray/slot/blob/main/LICENSE"
  - "https://github.com/xiray/slot/releases/tag/v1.6.0"
  - "https://github.com/xiray/slot/blob/main/README.en.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/xiray/slot/releases/download/v1.6.0/Slot-1.6.0.dmg
    credit: Slot contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Press Control-Shift in any text field and a grid of round buttons floats over the screen. Click one, or press its number, and Slot types the text stored behind it. The panel then disappears and you carry on writing.

TextExpander reacts to abbreviations you have to remember. Slot shows the choices instead, each with an icon and a short caption. The buttons can form a grid of up to 16 or a circle, and a button can be a folder that opens when you point at it.

- Each app can have its own set of texts, with a general set for the rest.
- Placeholders fill in the date, the time, the clipboard, a random choice or the result of a sum.
- A marker in the text decides where the cursor ends up, and a slot can press Tab or Return afterwards to move through a form.
- Start typing while the panel is open to search. Pinyin works for Chinese.
- A second shortcut can save the selected text into the next free slot.

Slot pastes through the clipboard and puts back what was there before. It needs the Accessibility permission for the shortcut and for pasting. Settings and presets can be exported to a file.

The interface is in Chinese and English, and there is no Dock icon. Slot needs macOS 13 or later on Apple silicon. It is signed with the developer's own certificate and not notarized, so macOS may block the first launch until you allow it in Privacy & Security.
