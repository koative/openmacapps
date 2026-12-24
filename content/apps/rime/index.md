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
verified: "2026-12-24"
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

Open a PDF in Rime and your desktop, widgets, icons, Dock, and menu bar freeze into frosted ice around the page. Switch to another app and the ice melts away. The frost uses your own wallpaper, blurred to match your screen.

Because it uses PDFKit, scrolling, zooming, and text selection behave like Preview. A slim capsule holds page controls, zoom, and tools, fading out when you scroll. It respects Dark Mode, Reduce Motion, and Reduce Transparency.

- Mark up pages with highlights, underlines, notes, rectangles, ovals, lines, and arrows in six colors, saved as standard PDF annotations with autosave and undo.
- Press Option-Command-O to view two PDFs side by side, each with its own zoom and tool controls.
- Press Command-K or select text to ask Google Gemini about the page, with answers placed beside the quoted line.
- Export the annotated PDF or save the current page as PNG or JPEG.

Rime requires macOS 27 or later. Because it is not notarized, macOS blocks the first launch until you select Open Anyway under System Settings, Privacy & Security. There is no tracking, and without a Gemini key the app never connects online. Adding a key stores it in Keychain and sends your question, PDF text, and a page image to Google when you ask. Google requires users to be 18 or older, and keys in the EEA, Switzerland, and the UK need billing enabled.
