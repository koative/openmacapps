---
name: "LiteMD"
summary: "Edits plain Markdown files on macOS with live preview, 20 color themes, and import or export for Word, PDF, and HTML."
category: "Writing"
tags:
  - markdown
  - markdown-editor
  - text-editor
alternativeTo:
  - typora
repository: "https://github.com/gentpan/LiteMD"
website: "https://litemd.app"
license: "MIT"
licenseUrl: "https://github.com/gentpan/LiteMD/blob/main/LICENSE"
download: "https://github.com/gentpan/LiteMD/releases/latest"
macos: "15"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/gentpan/LiteMD"
  - "https://github.com/gentpan/LiteMD/blob/main/LICENSE"
  - "https://github.com/gentpan/LiteMD/releases"
  - "https://litemd.app"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/gentpan/LiteMD/releases/download/v0.1.5/LiteMD-0.1.5.dmg"
    credit: "GiantAccel, LLC"
    license: "MIT; upstream app icon, trademarks retained"
---

Open any folder and edit plain `.md` files directly, with no proprietary database or export step. As an open-source alternative to Typora, LiteMD renders headings, links, code, KaTeX math, and Mermaid diagrams inline, or side by side in split view. The sidebar mirrors your directory tree with wiki links, an outline, full-text search, and a command palette.

Built with Swift and AppKit, it pairs separate fonts and layout sliders with light and dark themes, focus mode, and typewriter scrolling. You can import local font files or load a family from Google Fonts, registered only inside the app. Built-in conversion handles Word, PowerPoint, Excel, PDF, EPUB, HTML, OpenDocument, Rich Text, and LaTeX without extra runtimes.

LiteMD needs macOS 15 or later on Apple silicon or Intel and runs as a signed, notarized universal binary. The interface comes in English and Simplified Chinese. Local version history stays on disk, and preview libraries render offline.

Image OCR and audio transcription run on-device so documents and recordings never leave your Mac. Optional S3 or R2 backup stores credentials in the system keychain, downloads files to your Documents folder, and warns before overwriting changed remote copies. Updates use Ed25519-signed manifests verified before installation.
