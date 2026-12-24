---
name: "Markout"
summary: "Edits Markdown offline with live preview, math, and diagrams as a successor to MacDown."
category: "Writing"
tags:
  - markdown
  - editor
  - writing
  - text-editor
alternativeTo:
  - typora
repository: "https://github.com/maxmilian/markout"
website: "https://github.com/maxmilian/markout"
license: "MIT"
licenseUrl: "https://github.com/maxmilian/markout/blob/main/LICENSE"
download: "https://github.com/maxmilian/markout/releases/latest"
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/maxmilian/markout"
  - "https://github.com/maxmilian/markout/blob/main/LICENSE"
  - "https://github.com/maxmilian/markout/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/maxmilian/markout/main/Resources/Assets.xcassets/AppIcon.appiconset/icon_1024.png"
    credit: "maxmilian"
    license: "MIT; upstream app icon, trademarks retained"
---

Open a Markdown file in Markout to write in plain text beside a live preview rendered offline. Built with SwiftUI, TextKit, and WKWebView, it succeeds the unmaintained MacDown editor.

Unlike Typora, Markout is open source under the MIT license. You can open files from the terminal with the markout command after installing via Homebrew, and new documents join native window tabs you can drag apart.

- Renders GitHub-Flavored Markdown with cmark-gfm, highlight.js code coloring, KaTeX math, and Mermaid diagrams using bundled offline assets.
- Syncs scrolling between editor and preview, follows system light or dark appearance, and accepts custom CSS.
- Supports image paste and drop saved beside the document, find and replace, YAML front matter, and a table of contents.
- Exports standalone HTML with inlined CSS or PDF matching the live preview, and tracks live word and reading-time counts.

Markout requires macOS 14 or later, and the developer recommends an Apple silicon Mac. No CDN is used, so rendering stays offline, and recent files are stored locally in Application Support because ad-hoc signing prevents the system recents list from persisting. The release build is not notarized by Apple, so Gatekeeper warns on first launch; right-click the app and choose Open, or clear the quarantine flag with xattr. Building from source requires Xcode and XcodeGen.
