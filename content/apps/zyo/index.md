---
name: "Zyo"
summary: "Types Chinese by Pinyin or Wubi and shows a live translation of the highlighted candidate, all on the Mac."
category: "Utilities"
tags:
  - "input"
  - "translation"
  - "languages"
  - "keyboard"
  - "offline"
repository: "https://github.com/owenuone/Zyo"
website: "https://github.com/owenuone/Zyo"
license: "MIT"
licenseUrl: "https://github.com/owenuone/Zyo/blob/main/LICENSE"
download: "https://github.com/owenuone/Zyo/releases/latest"
freeDownload: true
macos: "26"
arch: "apple-silicon"
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/owenuone/Zyo"
assets:
  - path: ./assets/icon.png
    source: https://github.com/owenuone/Zyo/blob/main/Resources/AppIcon.icns
    credit: Owen
    license: All rights reserved; not covered by the MIT code license
icon: ./assets/icon.png
---

Zyo adds a Chinese input method to macOS whose candidate window has two rows: the usual characters, and a translation of the one that is highlighted. Pick from the first row to insert Chinese, or press the down arrow and Space to insert the foreign text instead. A tap on Shift turns the direction around, so you can type English and get Chinese.

Full Pinyin, three Shuangpin layouts and three Wubi versions are supported, built on the librime engine and the rime-ice dictionary. Words you choose are collected into a sentence and translated together, which can be switched off.

Translation uses the languages built into macOS, so what you type stays on the Mac. There are 18 foreign languages. English, German, French, Spanish and seven others work both ways, while Japanese, Korean, Russian, Ukrainian, Arabic, Thai and Hindi are only available from Chinese. Each language pack is downloaded once in the settings.

- Accented letters cannot be typed when translating into Chinese.
- macOS turns off third-party input methods in password fields.
- The dictionary is refreshed from GitHub every day, the app's only network use.

Installation takes a few steps. The zip holds an installer that asks for your administrator password and puts Zyo in `/Library/Input Methods`. It is ad-hoc signed and not notarized, so macOS blocks it until you click Open Anyway in Privacy & Security. macOS 26 and Apple silicon are required. Most of the documentation is in Chinese. The code is MIT, but the Zyo name, icon and mascot are reserved, and the bundled dictionaries keep their own licenses, some of them GPL.
