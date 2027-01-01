---
name: dmg7zz
summary: Installs apps from DMG files without mounting the disk image first.
category: Utilities
tags:
  - dmg
  - installer
  - archive
repository: https://github.com/JimmyPecmo/dmg7zz
website: https://github.com/JimmyPecmo/dmg7zz
license: CC0-1.0
licenseUrl: https://github.com/JimmyPecmo/dmg7zz/blob/main/LICENSE
download: https://github.com/JimmyPecmo/dmg7zz/releases/latest
freeDownload: true
macos: '13'
arch: both
notarized: false
featured: false
added: '2027-01-02'
verified: '2027-01-02'
sources:
  - https://github.com/JimmyPecmo/dmg7zz
  - https://github.com/JimmyPecmo/dmg7zz/blob/89993218fcf14152ab05caccaa7a1cd451ec890c/README.md
  - https://github.com/JimmyPecmo/dmg7zz/blob/89993218fcf14152ab05caccaa7a1cd451ec890c/THIRD_PARTY.md
  - https://github.com/JimmyPecmo/dmg7zz/blob/89993218fcf14152ab05caccaa7a1cd451ec890c/Native/engine.zsh
  - https://github.com/JimmyPecmo/dmg7zz/blob/main/LICENSE
  - https://github.com/JimmyPecmo/dmg7zz/releases/tag/v2.0.1
assets:
  - path: ./assets/icon.png
    source: https://github.com/JimmyPecmo/dmg7zz/blob/89993218fcf14152ab05caccaa7a1cd451ec890c/icon.png
    credit: JimmyPecmo
    license: CC0-1.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Drop a DMG on the window, and dmg7zz takes the app out and puts it in your Applications folder. No disk appears in Finder that you have to eject afterwards. The window shows how far it is.

By default the app goes into the Applications folder inside your home folder, which needs no administrator password. You can choose another place. If the app is already there, dmg7zz asks before it replaces the old copy.

Skipping the usual steps does not skip the safety checks. The script checks the app's signature and asks macOS whether it would allow the app. It also copies the mark that macOS puts on downloads, so Gatekeeper still checks the app at first launch. That does not make an unknown download safe, so use files from sources you trust.

The unpacking is done by 7-Zip, which comes inside the app under its own license. The rest of the code is in the public domain under CC0. Log files stay in your Library folder and can contain the names of your folders, so look through them before you share one.

dmg7zz needs macOS 13 or later and runs on Apple silicon and Intel. It is not notarized itself, so macOS blocks its own first launch until you allow it.
