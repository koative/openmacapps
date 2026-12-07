---
name: "Rime"
summary: "A PDF reader that freezes the desktop around the page into frosted ice, leaving only the document in view."
category: "Productivity"
tags:
  - reading
  - pdf
  - native
repository: "https://github.com/Yvsleyen00941/Rime"
website: "https://yorben.me/rime/"
license: "MIT"
licenseUrl: "https://github.com/Yvsleyen00941/Rime/blob/main/LICENSE"
download: "https://github.com/Yvsleyen00941/Rime/releases/latest"
macos: "27"
arch: apple-silicon
notarized: false
homebrew: "yvsleyen00941/tap/rime"
featured: false
added: "2026-11-06"
verified: "2026-11-06"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Yvsleyen00941/Rime"
  - "https://github.com/Yvsleyen00941/Rime/blob/main/LICENSE"
  - "https://github.com/Yvsleyen00941/Rime/releases/latest"
  - "https://yorben.me/rime/"
  - "https://github.com/Yvsleyen00941/homebrew-tap/blob/main/Casks/rime.rb"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Yvsleyen00941/Rime/main/Rime/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png"
    credit: "Yorben Vander Sleyen"
    license: "MIT; upstream app icon, trademarks retained"
---

Rime is a PDF reader for studying. When you open a document, the desktop, widgets, icons, Dock and menu bar freeze into frosted ice around the page, and the ice melts when you switch to another app. It is built on PDFKit, so zoom and text selection work like Preview, and highlights, underlines, notes and shapes are saved as standard PDF annotations. It suits people who read lecture notes or papers on the Mac and want the page without distractions.

Rime requires macOS 27 or later. The README says it is not notarized, so the first launch has to be allowed under System Settings, Privacy & Security. It has no network access and no tracking. Its README badge still reads macOS 14+, while the requirements section says 27.
