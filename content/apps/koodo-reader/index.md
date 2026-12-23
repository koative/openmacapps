---
name: "Koodo Reader"
summary: "A cross-platform ebook reader for EPUB, PDF, MOBI, comics and more, with optional cloud sync and backup."
category: "Productivity"
tags:
  - ebooks
  - reading
  - reader
  - cross-platform
  - ebook-reader
alternativeTo:
  - kindle
repository: "https://github.com/koodo-reader/koodo-reader"
website: "https://koodoreader.com"
license: "AGPL-3.0"
licenseUrl: "https://github.com/koodo-reader/koodo-reader/blob/dev/LICENSE"
download: "https://github.com/koodo-reader/koodo-reader/releases"
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-11-08"
icon: ./assets/icon.png
sources:
  - "https://github.com/koodo-reader/koodo-reader"
  - "https://github.com/koodo-reader/koodo-reader/blob/dev/LICENSE"
  - "https://github.com/koodo-reader/koodo-reader/releases"
  - "https://koodoreader.com"
  - "https://raw.githubusercontent.com/koodo-reader/koodo-reader/dev/README.md"
  - "https://koodoreader.com/en"
  - "https://www.koodoreader.com/en/pricing"
  - "https://github.com/koodo-reader/koodo-reader/releases/tag/v2.4.7"
assets:
  - path: ./assets/icon.png
    source: "https://raw.githubusercontent.com/koodo-reader/koodo-reader/dev/assets/icons/icon.icns"
    credit: "Koodo Reader contributors"
    license: "AGPL-3.0; upstream app icon, trademarks retained"
---

Koodo Reader keeps a library of ebooks and documents and opens them in a reader with highlights, notes and bookmarks. It reads EPUB, PDF, DRM-free MOBI and AZW3, plain text, FictionBook, comic archives, DjVu, Markdown and Word files, among others.

- Pages show as one column, two columns or a continuous scroll, with your choice of font, spacing, colors and margins.
- Text-to-speech, translation and dictionary lookup work inside the book, including local MDX dictionaries.
- Notes and highlights export as CSV, Markdown, HTML, TXT or PDF, and can be sent to Readwise, Notion, Obsidian or Joplin.
- Reading progress can sync with KOReader, and the library can be shared as an OPDS feed.

Amazon's Kindle app reads books from Amazon's store. Koodo Reader opens files you already have, as long as they carry no copy protection.

The site's FAQ says Koodo Reader Pro keeps books, reading progress, bookmarks, highlights and notes in step across your devices. Pro does this through a cloud storage service, Docker, WebDAV, FTP, SFTP, SMB or object storage. On the pricing page, the Free version has no book limit in the web and desktop apps, while the Android and iOS apps hold 20 books without Pro.

On GitHub, the Mac build comes as separate DMGs for Apple silicon and Intel, and Homebrew has a cask. The same app runs on Windows, Linux, Android, iOS and the web.

The AI translation, dictionary, summary and encyclopedia tools run on a model you configure. A password, a PIN or Touch ID can lock the library. The README says the app includes no tracking services and never uploads your reading data on its own.
