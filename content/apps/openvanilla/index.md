---
name: "OpenVanilla"
summary: "Adds Cangjie, Simplex, Dayi, Array and other table-based Chinese input methods to macOS."
category: "Utilities"
tags:
  - input
  - keyboard
  - languages
repository: "https://github.com/openvanilla/openvanilla"
website: "https://openvanilla.org/"
license: "MIT"
licenseUrl: "https://github.com/openvanilla/openvanilla/blob/master/LICENSE.txt"
download: "https://github.com/openvanilla/openvanilla/releases/latest"
freeDownload: true
macos: "10.15"
arch: both
notarized: true
homebrew: openvanilla
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/openvanilla/openvanilla"
  - "https://github.com/openvanilla/openvanilla/blob/master/LICENSE.txt"
  - "https://github.com/openvanilla/openvanilla/releases/tag/1.8.7"
  - "https://openvanilla.org/"
  - "https://github.com/openvanilla/openvanilla/tree/master/DataTables"
assets:
  - path: ./assets/icon.png
    source: https://github.com/openvanilla/openvanilla/blob/master/Images/OpenVanilla.xcassets/AppIcon.appiconset/1024X1024.png
    credit: OpenVanilla contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

OpenVanilla lets you type Chinese with the input methods that look characters up in a table. Choose it from the input menu at the top right of the screen, type the codes, and pick the character from the candidate window. Cangjie is the method you get after a fresh install.

These methods come with it:

- Cangjie and Simplex
- Dayi
- Array
- Jyutping for Cantonese, with or without tone numbers
- a symbol table and Japanese kana

You can add more. The preferences window imports `.cin` files, a plain-text table format, so a table for Wubi or a dialect works once you load it. The repository holds a large collection of tables, and the Chinese Open Desktop project has others. You can also write your own.

Bopomofo is not part of the package. The same group of authors makes a separate input method for it, McBopomofo. Boshiamy users are pointed to that product's own Mac version.

The download is a small installer app that copies the input method into your own Library folder. To remove it, delete OpenVanilla from `~/Library/Input Methods` and log out. If some apps show its menu icon in gray, the documented fix is to remove it, log in again and reinstall.

Version 1.8.7 is notarized, runs on Apple silicon and Intel, and needs macOS 10.15 or later. The project dates from 2004, and its documentation is in Chinese.
