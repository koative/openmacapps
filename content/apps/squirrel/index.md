---
name: "Squirrel"
summary: "Types Chinese on the Mac with Rime input schemes you can switch, add and edit in plain configuration files."
category: "Utilities"
tags:
  - input
  - keyboard
  - languages
  - privacy
  - offline
repository: "https://github.com/rime/squirrel"
website: "https://rime.im"
license: "GPL-3.0"
licenseUrl: "https://github.com/rime/squirrel/blob/master/LICENSE.txt"
download: "https://github.com/rime/squirrel/releases/latest"
freeDownload: true
macos: "13"
arch: both
notarized: true
homebrew: squirrel-app
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/rime/squirrel"
  - "https://github.com/rime/squirrel/blob/master/LICENSE.txt"
  - "https://github.com/rime/squirrel/releases/tag/1.1.2"
  - "https://rime.im"
assets:
  - path: ./assets/icon.png
    source: https://github.com/rime/squirrel/releases/tag/1.1.2
    credit: Squirrel contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Squirrel turns what you type into Chinese characters, using the Rime engine and an input scheme of your choice. A scheme decides how keys become text, so the same input method can work with pinyin or with other ways of typing. Ctrl+` or F4 opens the list of schemes while you write.

- Schemes for Luna Pinyin, Bopomofo, Cangjie, Stroke and Terra Pinyin come with the app.
- More schemes are installed with plum, a separate configuration tool that runs in Terminal.
- Options live in text files. After editing them, choose Deploy from the input menu to apply the change.
- The same engine has sister versions for Linux and Windows, so a personal setup can move between computers.

There is no settings window with switches for everything. People who only want pinyin with default options will find the input source built into macOS quicker to set up, while Squirrel rewards time spent in its files. The menus and most of the help pages are in Chinese.

Installation uses a package that places the input method in the system. If some apps do not accept text at first, log out and back in, then pick the icon marked ㄓ from the input menu. Version 1.1.2 is a universal build for Apple silicon and Intel, notarized by Apple, and needs macOS 13 or later. A nightly build also sits on the releases page, marked as a prerelease. The project is known in Chinese as 鼠鬚管.
