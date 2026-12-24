---
name: "ScreenCut"
summary: "Screenshot tool with shape and text annotations, OCR text recognition and optional Chinese-to-English translation."
category: "Utilities"
tags:
  - screenshots
  - annotation
  - ocr
  - translation
alternativeTo:
  - cleanshot
repository: "https://github.com/hlyIOS/ScreenCut"
website: "https://github.com/hlyIOS/ScreenCut"
license: "Apache-2.0"
licenseUrl: "https://github.com/hlyIOS/ScreenCut/blob/main/LICENSE"
download: "https://github.com/hlyIOS/ScreenCut/releases/latest"
macos: "15"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/hlyIOS/ScreenCut"
  - "https://github.com/hlyIOS/ScreenCut/blob/main/LICENSE"
  - "https://github.com/hlyIOS/ScreenCut/releases/latest"
---

Capture the whole screen or a selected region in ScreenCut when you need quick markup, extracted text, or a translation. Drawing tools cover rectangles, ellipses, arrows, freehand strokes, and text with selectable font sizes, line thicknesses, and colors. Built-in OCR reads text inside a selected area so you can copy it.

Chinese-to-English translation does not work out of the box. You must configure your own large language model endpoint using the repository's setup guide and backend/translate.py script. If you enable translation, text is sent to the large language model endpoint you configure.

You configure shortcut keys from Preferences via the menu bar icon, for example Control-X to translate to English. The app is built for macOS 15, and the README notes that compatibility with other macOS versions may need further testing. Unlike CleanShot X, ScreenCut is open source. macOS blocks the first launch because the app is not notarized; you can allow it in System Settings.
