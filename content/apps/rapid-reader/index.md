---
name: "Rapid Reader"
summary: "A speed reader that shows EPUB, PDF, DOCX and web articles one word at a time, with a full-text view to resume anywhere."
category: "Education"
tags:
  - reading
  - ebooks
  - pdf
  - focus
  - ebook-reader
repository: https://github.com/Zer0codestuff/Rapid-Reader
website: https://github.com/Zer0codestuff/Rapid-Reader
license: MIT
licenseUrl: https://github.com/Zer0codestuff/Rapid-Reader/blob/main/LICENSE
download: https://github.com/Zer0codestuff/Rapid-Reader/releases
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/Zer0codestuff/Rapid-Reader
  - https://github.com/Zer0codestuff/Rapid-Reader/blob/main/LICENSE
  - https://github.com/Zer0codestuff/Rapid-Reader/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/Zer0codestuff/Rapid-Reader/main/Sources/RapidReader/Resources/AppIcon.icns
    credit: "Gabriele Monni"
    license: "MIT repository asset; Rapid Reader name and icon retained by the author"
---

Press Space to start reading books and web articles one word at a time in a fixed spot, with a highlighted pivot letter. Rapid Reader imports EPUB, PDF, DOCX, RTF, HTML, Markdown, plain text, pasted text, and web articles into a local library that remembers your progress.

Unless a release states it is notarized, the universal DMG is ad-hoc signed, so macOS may block the first launch until you allow it in System Settings. It requires macOS 14 or later on Apple Silicon or Intel. macOS 26 adds Liquid Glass controls, while macOS 14 and 15 use a fallback. Sparkle updates work only in builds with a public key.

Switch to full-text mode to scroll normally, then click any word to resume there. Up and Down arrows change speed, Left and Right move through words, and Command-F searches the document. You can adjust chunk size, punctuation pauses, font size, and light, dark, or sepia themes, and view reading time in Statistics.

Native library data, notes, favorites, sections, and EPUB cover art stay in `~/Library/Application Support/Rapid Reader`, with no account or cloud sync. A separate web version also supports local imports, notes, search, themes, and offline reading using browser storage.
