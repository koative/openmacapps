---
name: "PreviewMD"
summary: "Quick Look previews for Markdown files in Finder, plus a small native reader for files and folders."
category: "Productivity"
tags:
  - markdown
  - quick-look
  - native
  - privacy
repository: "https://github.com/ychani/PreviewMD"
website: "https://github.com/ychani/PreviewMD"
license: "MIT"
licenseUrl: "https://github.com/ychani/PreviewMD/blob/develop/LICENSE"
download: "https://github.com/ychani/PreviewMD/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/ychani/PreviewMD"
  - "https://github.com/ychani/PreviewMD/blob/develop/LICENSE"
  - "https://github.com/ychani/PreviewMD/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/ychani/PreviewMD/develop/packaging/AppIcon.icns"
    credit: "NarNar Labs"
    license: "MIT; upstream app icon, trademarks retained"
---

Select a Markdown file in Finder and press Space to read it formatted with headings, tables, task lists, front matter, and local images. Quick Look handles `.md`, `.markdown`, R Markdown, and Quarto files in light or dark mode. Open the PreviewMD app when you want to browse folders, follow Obsidian wikilinks, render Mermaid diagrams, or edit with Preview, Split, and Edit views.

Quick Look shows the first 2 MB of a file, displays wikilinks as text, and does not render Mermaid diagrams. It caps previews at 64 images, 4 MB per image, and 16 MB total. The app opens files over 5 MB read-only, and its folder tree skips hidden folders and `node_modules`. Launch PreviewMD once to register Quick Look, then enable it under Extensions in System Settings if Finder still shows plain text.

It requires macOS 13 or later on Apple silicon or Intel, and the release download is notarized. Source builds are ad-hoc signed. If you use Homebrew 7 or later, install with the full cask name `ychani/tap/previewmd`.

Documents render locally with no accounts, telemetry, or automatic update checks. Quick Look always blocks remote images, and the app blocks them until you load them for the current document. Read Aloud sends text to the separate Univocal app over a local Unix socket once you allow access. Clicking the Get Univocal link in that menu lets the developer count visits on the Univocal website.
