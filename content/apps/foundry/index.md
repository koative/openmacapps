---
name: "Foundry"
summary: "Opens from Command-Space to find apps, files and clipboard history, convert files, tile windows and ask an AI model."
category: "Productivity"
tags:
  - launcher
  - search
  - clipboard
  - snippets
  - keyboard-shortcuts
alternativeTo:
  - raycast
  - alfred
  - spotlight
repository: "https://github.com/hridaya423/foundry"
website: "https://foundry.hridya.tech"
license: "MIT"
licenseUrl: "https://github.com/hridaya423/foundry/blob/main/LICENSE"
download: "https://github.com/hridaya423/foundry/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "hridaya423/tap/hridya-foundry"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/hridaya423/foundry"
  - "https://github.com/hridaya423/foundry/blob/main/LICENSE"
  - "https://github.com/hridaya423/foundry/releases/tag/v1.4.0"
  - "https://foundry.hridya.tech"
  - "https://github.com/hridaya423/homebrew-tap/blob/main/Casks/hridya-foundry.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/hridaya423/foundry/releases/download/v1.4.0/Foundry-1.4.0-build-9.zip
    credit: Foundry contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Foundry opens a search bar on Command-Space. Type a few letters and it finds the app, System Settings pane, Shortcut or file you meant, or something you copied an hour ago. Setup asks before taking the shortcut from Spotlight, and moves Raycast or Alfred to Option-Space if either holds it.

The same bar does small jobs. Type `5 km to miles` for the calculator, which also handles dates, currencies and time zones. Type `left half` to pick one of 34 window layouts, each of which can have its own shortcut. `f invoice kind:pdf` searches files with Quick Look on Space, and Command-K lists every action for the selected result.

- Clipboard history for text, files, links and images, plus snippets that expand as you type.
- File conversion between image, audio, video, PDF and document formats.
- Screen text capture, QR codes, a colour picker and JSON, base64 and timestamp tools.
- Quicklinks and Script Commands in Raycast's format.
- Answers from Apple Intelligence, or from OpenAI, Anthropic, Gemini or a local server such as Ollama, with keys kept in the Keychain.

Raycast and Alfred grow through extension stores and workflows. Foundry is a 9.7 MB app with no account and no extension store. Some converters need ffmpeg, ImageMagick, pandoc or LibreOffice, which it installs with Homebrew after you approve.

Foundry needs an Apple silicon Mac with macOS 14 or later. Version 1.4.0 is signed and notarized, and a Homebrew tap installs it.
