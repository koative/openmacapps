---
name: "Leaf"
summary: "Mac reader for EPUB, MOBI and AZW3 books with tunable typography, time-left estimates and find-in-book, and no library."
category: "Education"
tags:
  - ebook-reader
  - ebooks
  - reading
  - offline
alternativeTo:
  - kindle
repository: "https://github.com/chengffei/leaf"
website: "https://chengffei.github.io/leaf/"
license: "MIT"
licenseUrl: "https://github.com/chengffei/leaf/blob/main/LICENSE"
download: "https://github.com/chengffei/leaf/releases"
macos: "15"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-11-06"
icon: "./assets/icon.png"
sources:
  - "https://github.com/chengffei/leaf"
  - "https://github.com/chengffei/leaf/blob/main/LICENSE"
  - "https://github.com/chengffei/leaf/releases"
  - "https://chengffei.github.io/leaf/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/chengffei/leaf/releases/latest/download/Leaf.dmg"
    credit: "Felix (chengffei)"
    license: "MIT; upstream app icon, trademarks retained"
---

Leaf opens one book per window. Double-click an EPUB, MOBI or AZW3 file in Finder and it reads like a Kindle: you can change the font, size, spacing, margins, theme and layout, see time left in the chapter or book, jump to a percentage or location, search the text and read footnotes in place. It remembers your place even after a file is renamed or moved, and it has no import step or account. It suits readers who want one book at a time rather than a library manager. Unlike Amazon's Kindle app, it has no store and asks for no account.

It needs macOS 15 or later. The app is not notarized by Apple, so the first launch needs Open Anyway under Privacy & Security. MOBI and AZW3 files must be DRM-free. Highlights, bookmarks and a dictionary are on the roadmap, and PDF is not planned. The reader bundles foliate-js, an MIT-licensed rendering library, and its notice is included in the assets folder. Leaf itself is MIT-licensed.
