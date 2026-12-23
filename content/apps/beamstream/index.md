---
name: "Beamstream"
summary: "A keyboard launcher that opens apps and files, keeps clipboard history, arranges windows and does sums."
category: "Productivity"
tags:
  - launcher
  - clipboard
  - snippets
  - window-management
  - extensions
  - search
alternativeTo:
  - raycast
  - alfred
  - spotlight
repository: "https://github.com/getbeamstream/beamstream"
website: "https://getbeamstream.github.io"
license: "MIT"
licenseUrl: "https://github.com/getbeamstream/beamstream/blob/main/LICENSE"
download: "https://github.com/getbeamstream/beamstream/releases/latest"
freeDownload: true
macos: "13"
arch: both
notarized: true
homebrew: "getbeamstream/tap/beamstream"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/getbeamstream/beamstream"
  - "https://github.com/getbeamstream/beamstream/blob/main/LICENSE"
  - "https://github.com/getbeamstream/beamstream/releases/tag/v0.1.2"
  - "https://github.com/getbeamstream/beamstream/blob/main/docs/extensions.md"
  - "https://getbeamstream.github.io"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/getbeamstream/beamstream/releases/download/v0.1.2/Beamstream.zip"
    credit: "Beamstream contributors"
    license: "MIT; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Press Command-Space, or Option-Space while Spotlight still holds that shortcut, and type. Beamstream finds apps and files, works out `200 * 15%`, converts `10 km to mi`, and searches a site when you start with a short prefix such as `gh` for GitHub.

The same field reaches the rest of its tools:

- clipboard history with pins, which skips copies marked as private
- saved snippets that can fill in the date or the clipboard
- window halves, quarters and moves between displays, also through global shortcuts
- a process list that can quit or kill an app
- emoji, system commands, keep-awake, and a keyboard lock for cleaning the keys

Files come from an index of its own that covers your home folder. It leaves out hidden files, the Library folder and anything a `.gitignore` excludes.

Raycast and Alfred have far larger collections of add-ons, and both charge for some features. Beamstream is young, at version 0.1.2, with a small reviewed store of extensions. Each one is a script in any language that prints its results as JSON. Extensions run with the same permissions as Beamstream, Accessibility included, so read the code before you install one.

Questions to an AI model are optional. They go to Ollama on your Mac, or to Claude or OpenAI with your own API key, and the commands stay hidden until you set one up. Currency rates are fetched from the European Central Bank.

The download is a notarized zip for Apple silicon and Intel and needs macOS 13 or later. The Accessibility permission is needed to paste, read selected text and move windows. Commands are understood in English and French.
