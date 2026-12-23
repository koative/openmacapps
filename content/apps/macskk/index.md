---
name: "macSKK"
summary: "A Japanese input method for macOS that uses SKK, where you mark the words to convert as you type."
category: "Utilities"
tags:
  - input
  - keyboard
  - languages
  - writing
repository: "https://github.com/mtgto/macSKK"
website: "https://mtgto.github.io/macSKK/"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/mtgto/macSKK/blob/main/LICENSE"
download: "https://github.com/mtgto/macSKK/releases/latest"
freeDownload: true
macos: "13.3"
arch: both
notarized: true
homebrew: "macskk"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/mtgto/macSKK"
  - "https://github.com/mtgto/macSKK/blob/main/LICENSE"
  - "https://github.com/mtgto/macSKK/releases/tag/2.23.2"
  - "https://mtgto.github.io/macSKK/"
  - "https://mtgto.github.io/macSKK/guide/install"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/mtgto/macSKK/blob/main/macSKK/Assets.xcassets/AppIcon.appiconset/Icon-256@2x.png"
    credit: "mtgto"
    license: "GPL-3.0-or-later; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

macSKK types Japanese the SKK way. You hold Shift at the start of a word that should become kanji and again where its ending begins, so the input method never has to guess how a sentence divides. Text you do not mark stays in kana.

After installing it, you add it as an input source under Keyboard in System Settings and give it one or more SKK dictionaries. Words you register go into your own dictionary, which is tried along with the others.

- Completion suggests readings you have typed before.
- Private mode stops new words from being saved.
- Direct mode passes keys straight through in the apps you choose, such as an Emacs with its own SKK.
- Romaji rules, key bindings and layouts such as Dvorak can be changed.
- An SKK server on the network can act as a dictionary.
- iCloud can carry settings and your own dictionary to another Mac.

An input method sees everything you type, including passwords. macSKK runs in the macOS sandbox with limited network and file access, and its author uses no third-party libraries. The check for new versions happens in a separate process that asks GitHub.

The settings window comes in Japanese and English, the documentation in Japanese only. Text entry does not work in apps built on Java AWT, which includes some JetBrains products.

Version 2.23.2 needs macOS 13.3 or later. The download is a disk image with a notarized installer package inside, because Apple does not accept Japanese input methods in the Mac App Store. It contains Apple silicon and Intel code, but the author tests only on Apple silicon.
