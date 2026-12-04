---
name: "yabbistir"
summary: "Opens clipboard history just under the text caret, searches as you type and pastes with Return, extended by JavaScript add-ons."
category: "Productivity"
tags:
  - clipboard-manager
  - clipboard
  - menu-bar
  - keyboard
  - plugins
alternativeTo:
  - paste
repository: "https://github.com/berkaygkc/yabbistir"
website: "https://berkaygkc.github.io/yabbistir-site/"
license: "MIT"
licenseUrl: "https://github.com/berkaygkc/yabbistir/blob/main/LICENSE"
download: "https://github.com/berkaygkc/yabbistir/releases/latest"
macos: "26"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "berkaygkc/tap/yabbistir"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/berkaygkc/yabbistir"
  - "https://github.com/berkaygkc/yabbistir/blob/main/LICENSE"
  - "https://github.com/berkaygkc/yabbistir/releases/tag/v0.6.0"
  - "https://github.com/berkaygkc/yabbistir-extensions"
  - "https://github.com/berkaygkc/homebrew-tap/blob/main/Casks/yabbistir.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/berkaygkc/yabbistir/releases/download/v0.6.0/yabbistir-0.6.0.dmg
    credit: yabbistir contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

yabbistir keeps what you copy and brings it back without the mouse. Press Shift-Command-V and a panel opens a few points under the text caret, so it never covers what you are typing. Type to search, move with the arrow keys, and press Return to paste into the app you were in.

Rows are one line each. Details appear only when you ask for them.

- A stack mode: copy several things with Shift-Command-C, then each Command-V pastes the next in order.
- Transforms on any item, such as Base64, colour conversions to RGB, HSL or OKLCH, image conversion and text recognition.
- Categories that open as their own column beside the history.
- Long tasks from extensions, such as video downloads, run as jobs with a progress ring on the menu bar icon.

Extensions are small JavaScript packages that add commands, transforms, tags and columns. Each one shows what it wants to reach, such as websites, programs or your history, before you install it. An open repository lists 36 of them, from two-factor codes and GitHub to on-device translation.

Paste is built around pinboards and sync across devices. yabbistir stays on one Mac and grows through those extensions. Copies from password managers are never saved, and items expire a year after you last used them. The interface comes in nine languages, Turkish and Japanese among them.

It lives in the menu bar with no Dock icon. It needs macOS 26 or later on Apple silicon. Version 0.6.0 is signed and notarized, and a Homebrew tap from the developer installs it.
