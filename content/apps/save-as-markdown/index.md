---
name: "Save as Markdown"
summary: "Saves a Safari page, a YouTube transcript or selected text as a Markdown file from the right-click menu."
category: "Productivity"
tags:
  - markdown
  - safari
  - extensions
  - youtube
  - files
repository: "https://github.com/geragarazagh/save-as-markdown"
website: "https://geragaraza.com/apps/save-as-markdown/"
license: "MIT"
licenseUrl: "https://github.com/geragarazagh/save-as-markdown/blob/main/LICENSE"
download: "https://github.com/geragarazagh/save-as-markdown/releases/latest"
macos: "13"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "geragarazagh/tap/save-as-markdown"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/geragarazagh/save-as-markdown"
  - "https://github.com/geragarazagh/save-as-markdown/blob/main/LICENSE"
  - "https://github.com/geragarazagh/save-as-markdown/releases/tag/v0.3"
  - "https://geragaraza.com/apps/save-as-markdown/"
  - "https://github.com/geragarazagh/save-as-markdown/blob/main/AGENTS.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/geragarazagh/save-as-markdown/blob/main/docs/icon.png
    credit: Save as Markdown contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Right-click a page in Safari, choose Save as Markdown, and the article lands on your desktop as a `.md` file. On a YouTube video, the file includes the transcript. In other apps, select some text and pick the same command from the Services menu.

Each file is named after the date, the time and the title of the page, or the first line of your selection. An existing file is never overwritten.

A small window holds the settings:

- Save To chooses the folder: Desktop, Downloads, Documents or another one in your home folder or on an external drive.
- Copy can also put the text, the file or its path on the clipboard.
- With saving turned off, the Markdown is only copied.

Nothing stays running in the background. Safari starts the extension, macOS starts a helper for selected text, and closing the settings window quits the app.

There are two steps before the first use. Open the app once so that macOS learns about the Services command, then turn on the extension in Safari's settings and allow it on websites. Safari grants that access per site or for all sites, and an extension with access to all of them can read every page you visit. Other browsers have no extension, but the command for selected text works in them.

The developer also has a separate edition without a window, set up from the command line. Only one of the two can be installed at a time.

Version 0.3 requires an Apple silicon Mac with macOS 13 or later. It is notarized by Apple, and it checks for updates only while its window is open.
