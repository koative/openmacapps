---
name: "azooKey"
summary: "Converts kana to kanji as you type Japanese, with a neural model that runs on the Mac."
category: "Utilities"
tags:
  - input
  - keyboard
  - languages
  - local-ai
repository: "https://github.com/azooKey/azooKey-Desktop"
website: "https://github.com/azooKey/azooKey-Desktop"
license: "MIT"
licenseUrl: "https://github.com/azooKey/azooKey-Desktop/blob/main/LICENSE"
download: "https://github.com/azooKey/azooKey-Desktop/releases/latest"
freeDownload: true
macos: "14"
arch: both
notarized: true
homebrew: azookey
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/azooKey/azooKey-Desktop"
  - "https://github.com/azooKey/azooKey-Desktop/blob/main/LICENSE"
  - "https://github.com/azooKey/azooKey-Desktop/releases/tag/v0.1.5"
assets:
  - path: ./assets/icon.png
    source: https://github.com/azooKey/azooKey-Desktop/blob/main/azooKeyMac/Assets.xcassets/AppIcon.appiconset/1024.png
    credit: azooKey contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

azooKey writes Japanese on the Mac and picks the kanji with Zenzai, a neural conversion engine that ships inside the installer. Live conversion changes the text while you type, so many sentences need no press of the space bar.

- History learning adapts the candidates to what you picked before.
- A user dictionary holds names and terms the engine would not guess.
- A profile prompt gives the engine a short description of you as context for its choices.
- AZIK, a faster romaji layout, is supported without extra files.
- A separate command asks a language model to rewrite text or suggest a fitting expression.

The conversion itself happens on the computer. The rewriting command can use Apple's on-device model or OpenAI. With OpenAI you enter your own key, and the text goes to its servers.

The project calls the Mac version an alpha and promises nothing about how it behaves. Its developers test on macOS 15. They say macOS 14 and 26 can run it but have not been verified, so keep the input source that comes with macOS enabled next to it. Updating from 0.1.4 can lose the learning history unless you import the old data from the settings afterwards.

After running the installer, log out and back in, then add azooKey under Keyboard, Input Sources, Japanese in System Settings. Version 0.1.5 is a universal build of about 126 MB for Apple silicon and Intel, notarized by Apple. Newer beta builds appear on the releases page as prereleases.
