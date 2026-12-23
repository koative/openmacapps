---
name: "Rede"
summary: "Reads EPUB, AZW3, MOBI and TXT books with highlights, notes and iCloud sync, designed around Chinese text."
category: "Productivity"
tags:
  - ebook-reader
  - reading
  - epub
  - sync
alternativeTo:
  - kindle
repository: "https://github.com/qyangcv/Rede"
website: "https://github.com/qyangcv/Rede"
license: "MIT"
licenseUrl: "https://github.com/qyangcv/Rede/blob/main/LICENSE"
download: "https://github.com/qyangcv/Rede/releases/latest"
macos: "26"
arch: both
notarized: true
freeDownload: true
homebrew: "qyangcv/tap/rede"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/qyangcv/Rede"
  - "https://github.com/qyangcv/Rede/blob/main/LICENSE"
  - "https://github.com/qyangcv/Rede/releases/tag/v2.7.4"
  - "https://github.com/qyangcv/homebrew-tap/blob/main/Casks/rede.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/qyangcv/Rede/releases/download/v2.7.4/Rede-2.7.4.dmg
    credit: Rede contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Rede keeps a library of ebooks and opens them in a paged reader built for Chinese text. You import EPUB, AZW3, MOBI or TXT files, and Rede turns each one into EPUB on the way in. Exports come out as EPUB too.

The reader lets you change the font, line spacing, paragraph spacing and margins, and switch between one and two columns. Light and dark modes follow the system, and a progress bar sits under the page.

- Search inside a book, with bookmarks, highlights and notes.
- Batch management of the library, with categories and a metadata view for each book.
- Optional conversion of Traditional Chinese text to Simplified while you read.
- Sync of books, categories, reading position and annotations through your private iCloud database. There is no account of its own.

Amazon's Kindle app shows books bought from Amazon. Rede only opens files you import.

Some things are out of scope. Rede does not open PDFs, DRM-protected books, fixed-layout books or comics, and it has no vertical text, WebDAV, OPDS or Calibre support. Traditional Chinese support is limited.

The interface is in Chinese only. An iPhone version is in TestFlight testing, and there is no iPad build. Rede needs macOS 26 or later. Version 2.7.4 is a Universal build for Apple silicon and Intel, signed and notarized, and a Homebrew tap from the developer installs it.
