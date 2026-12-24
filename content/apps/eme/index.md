---
name: "EME"
summary: "Markdown editor with source, preview and split views, focus mode, math and export to HTML or PDF."
category: "Writing"
tags:
  - markdown
  - markdown-editor
  - text-editor
alternativeTo:
  - typora
repository: "https://github.com/egoist/eme"
website: "https://github.com/egoist/eme"
license: "MIT"
licenseUrl: "https://github.com/egoist/eme/blob/dev/LICENSE"
maintenance: "unmaintained"
maintenanceNote: "No release since July 2020 and no push since December 2022 (checked November 2026)."
download: "https://github.com/egoist/eme/releases"
macos: "10.10"
arch: both
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/egoist/eme"
  - "https://github.com/egoist/eme/blob/dev/LICENSE"
  - "https://github.com/egoist/eme/releases"
  - "https://raw.githubusercontent.com/egoist/eme/dev/README.md"
  - "https://raw.githubusercontent.com/egoist/eme/dev/package.json"
  - "https://github.com/egoist/eme/releases/tag/v0.15.1"
  - "https://typora.io/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/egoist/eme/releases/download/v0.15.1/EME-0.15.1.dmg
    credit: EME contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Write Markdown in EME while choosing whether the window shows the source editor, the rendered preview, or both side by side. A focus mode hides the rest of the interface when you want fewer distractions.

The project wiki documents its keyboard shortcuts. Unlike Typora, EME is open source under the MIT license, and you can build it from source with Yarn.

- Switch between source, preview, and split views at any time.
- Typeset math formulas inside your Markdown documents.
- Export finished notes from Markdown to HTML or PDF.
- Turn on optional GitHub Gist sync to upload each file after saving.

The repository is archived and has had no push since December 2022. Its final release from July 2020 runs on Electron 7.2.3 and ships a single Mac DMG alongside Linux packages. The download is not notarized, so macOS blocks the first launch until you allow it in System Settings. It is an Intel build, which Apple silicon Macs run through Rosetta 2.
