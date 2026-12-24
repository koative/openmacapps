---
name: Notenik
summary: A note-taking app that stores each note as a plain-text file with custom fields, Markdown bodies and tags.
category: Writing
tags:
  - notes
  - markdown
  - plain-text
  - publishing
  - note-taking
repository: https://github.com/hbowie/Notenik-25
website: https://notenik.app
license: MIT
licenseUrl: https://github.com/hbowie/Notenik-25/blob/main/LICENSE.md
download: https://apps.apple.com/us/app/notenik/id1465997984
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/hbowie/Notenik-25
  - https://github.com/hbowie/Notenik-25/blob/main/LICENSE.md
  - https://github.com/hbowie/notenik-swift
  - https://apps.apple.com/us/app/notenik/id1465997984
  - https://notenik.app
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/hbowie/Notenik-25/main/Notenik/Assets.xcassets/AppIcon.appiconset/Notenik%20App%20Icon%20512.png
    credit: Herb Bowie
    license: MIT repository asset; Notenik name and logo retained by the author
---

Open folders of Markdown notes as Notenik Collections, including the project's own documentation and website source files. You can also follow an introductory YouTube video or ask questions on the Notenik Discourse forum.

GitHub provides no downloadable release builds for Notenik. To get a working copy on your Mac, install it from the Mac App Store or visit notenik.app for more information.

The Mac interface is written in Swift with AppKit and Cocoa. Active development moved from the older `notenik-swift` repository to `Notenik-25` in 2025, while earlier Java repositories remain inactive.

All of Notenik's Swift code carries the MIT License across several repositories, including its custom Markdown parser, a core library without Cocoa, and a basic, incomplete Textile parser. Third-party packages it pulls in, such as cmark, CoreXLSX, MathJax, and ZIPFoundation, carry their own separate licenses.
