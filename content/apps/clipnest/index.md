---
name: "Clipnest"
summary: "Opens a keyboard-driven clipboard history with number keys and the scroll wheel, then pastes the pick back into the app."
category: "Productivity"
tags:
  - clipboard-manager
  - clipboard
  - snippets
  - ocr
  - keyboard-shortcuts
  - cross-platform
alternativeTo: ["paste"]
repository: "https://github.com/echoVic/clipnest"
website: "https://clipnest.echovic.com/"
license: "MIT"
licenseUrl: "https://github.com/echoVic/clipnest/blob/main/LICENSE"
download: "https://github.com/echoVic/clipnest/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/echoVic/clipnest"
  - "https://github.com/echoVic/clipnest/blob/main/LICENSE"
  - "https://github.com/echoVic/clipnest/blob/main/README.en.md"
  - "https://github.com/echoVic/clipnest/releases/tag/v0.1.19"
  - "https://clipnest.echovic.com/"
  - "https://pasteapp.io/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/echoVic/clipnest/blob/main/resources/icon.png
    credit: Clipnest contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Clipnest records what you copy and brings it back with Command-Shift-V. In the panel, a number from 1 to 9 pastes that entry at once. The arrow keys or the scroll wheel move through the list, Return pastes into the app you came from, and Escape closes it.

It keeps plain text, links, code and PNG images, and moves a repeated copy to the top instead of storing it twice. Command-K searches the text, titles and source apps, with filters by kind. Text inside screenshots is recognized on the Mac with the Vision framework and becomes searchable too. Other features:

- a paste sequence that pastes several copies back in the order you made them;
- a pinned mode that keeps the panel open while you paste into several apps;
- saved phrases, up to three of them bound to their own global shortcuts;
- upper or lower case conversion, and merging of several entries before pasting.

Keys, tokens and card numbers are recognized and masked in the list. A regular expression can skip content such as one-time codes, and per-app exclusions keep password managers out. Like Paste, Clipnest is a searchable history; it has no cloud sync, and history moves between computers by exporting a ZIP file.

The interface is in Simplified Chinese, with an English README. Clipnest needs macOS 13 or later and is a universal build, signed and notarized. Pasting automatically needs Accessibility permission.
