---
name: "Refbin"
summary: "Organizes images, design files and clips from your own folders with tags, ratings and search inside pictures."
category: "Design"
tags:
  - reference
  - photo-library
  - collections
  - tagging
  - ocr
  - mcp
alternativeTo:
  - adobe-bridge
repository: https://github.com/unreadcode/refbin
website: https://github.com/unreadcode/refbin
license: "GPL-3.0"
licenseUrl: https://github.com/unreadcode/refbin/blob/master/LICENSE
download: https://github.com/unreadcode/refbin/releases/latest
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/unreadcode/refbin
  - https://github.com/unreadcode/refbin/blob/master/LICENSE
  - https://github.com/unreadcode/refbin/releases/tag/v1.2.0
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/unreadcode/refbin/releases/download/v1.2.0/Refbin-1.2.0-arm64.dmg
    credit: Refbin contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Refbin is a library for the pictures and files you collect while designing. Point it at a folder and it indexes the contents where they are, without copying or moving anything. If you rename a file in Finder, its tags, ratings and notes stay with it.

Searching goes beyond file names. Text inside images is recognized, and you can look for similar pictures, filter by color, or drop an image on the search field.

- Smart folders collect everything that matches a mix of color, tags, rating, format and size.
- Exact and near duplicates are grouped for review.
- The background can be removed from one image or a hundred.
- A palette view turns the colors of a selection into CSS, Tailwind or SwiftUI code.
- A floating collector takes files and pictures dropped from any app.

Adobe Bridge is tied to Adobe's own programs and needs an Adobe account. Refbin has no account, and it previews Photoshop, Illustrator and Sketch files next to photos, video, audio and fonts. An existing Eagle library can be imported with its tags and notes, and the original is only read.

Text recognition and similarity search run on the Mac. A local API and an MCP server, both off until you enable them, let scripts or AI assistants search and tag the library. Permanent deletion always asks for Touch ID or a password.

Version 1.2.0 needs Apple silicon and macOS 14 or later. It is ad-hoc signed and not notarized, so macOS blocks the first launch until you allow it.
