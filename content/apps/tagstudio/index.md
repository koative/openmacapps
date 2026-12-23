---
name: "TagStudio"
summary: "Organise photos and other files with rich tags, fields and boolean search, layered over your existing folders."
category: "Productivity"
tags:
  - files
  - organization
  - tagging
  - photo-library
  - cross-platform
alternativeTo:
  - adobe-bridge
repository: https://github.com/TagStudioDev/TagStudio
website: https://docs.tagstud.io/
license: "GPL-3.0-only"
licenseUrl: https://github.com/TagStudioDev/TagStudio/blob/main/LICENSE
download: https://github.com/TagStudioDev/TagStudio/releases
arch: both
freeDownload: true
featured: false
added: '2026-10-29'
verified: '2026-10-29'
icon: ./assets/icon.png
sources:
  - https://github.com/TagStudioDev/TagStudio
  - https://github.com/TagStudioDev/TagStudio/blob/main/LICENSE
  - https://github.com/TagStudioDev/TagStudio/blob/main/REUSE.toml
  - https://github.com/TagStudioDev/TagStudio/releases
  - https://docs.tagstud.io/install/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/TagStudioDev/TagStudio/main/src/tagstudio/resources/icon.icns
    credit: "TagStudio contributors"
    license: "GPL-3.0-only (per REUSE.toml); upstream app icon, trademarks retained"
---

TagStudio turns any folder into a library and lets you describe its files with tags that have aliases, colours and parent tags, plus text and date fields. Searches combine tags, paths, file types and media types with AND, OR and NOT, and a preview panel shows images, including RAW formats, as well as video, audio, text and several creative-app project files.

It is a tagging and cataloguing tool rather than a photo editor: files stay where they are, and the library data lives in a SQLite database inside a hidden folder at the library root. Adobe Bridge also tags photos and design files in place, but it opens them in Adobe's apps, and TagStudio has no such link. The project still labels its releases alpha. Builds for Apple silicon and Intel Macs are on GitHub releases; video thumbnails and playback need FFmpeg installed separately.
