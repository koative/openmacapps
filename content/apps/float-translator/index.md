---
name: "Float Translator"
summary: "Floating window that translates typed text or the clipboard with the translation service built into macOS."
category: "Utilities"
tags:
  - translation
  - menu-bar
  - clipboard
repository: "https://github.com/zorth64/FloatTranslator"
website: "https://github.com/zorth64/FloatTranslator"
license: "GPL-3.0-only"
licenseUrl: "https://github.com/zorth64/FloatTranslator/blob/main/LICENSE"
download: "https://github.com/zorth64/FloatTranslator/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/zorth64/FloatTranslator"
  - "https://github.com/zorth64/FloatTranslator/blob/main/LICENSE"
  - "https://github.com/zorth64/FloatTranslator/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/zorth64/FloatTranslator/main/FloatTranslator/Assets.xcassets/AppIcon.appiconset/FloatTranslator-512%402x.png"
    credit: "Float Translator contributors"
    license: "GPL-3.0-only; upstream app icon, trademarks retained"
---

Translate a snippet while reading or writing in another app by summoning a small window that stays above normal and full-screen windows. Float Translator lives in the menu bar with no Dock icon, so it stays out of your way until you trigger it.

You assign a keyboard shortcut to summon or hide the window from anywhere. Translation runs through the service built into macOS.

- Open the window with a keyboard shortcut you configure, and hide it again the same way.
- Optionally read the current clipboard contents into the input field every time the window opens.
- Optionally translate copied text automatically whenever the window appears.
- Dismiss the window automatically when you copy the translated result to your clipboard.

Float Translator requires macOS 14 Sonoma or later. It is a universal build for Apple silicon and Intel Macs. The source code is licensed under GPL-3.0. Apple has not notarized the build. Allow the first launch in System Settings, under Privacy & Security.
