---
name: "KeyEcho"
summary: "Plays mechanical keyboard sounds for every keystroke, with free and custom sound packs, in a small Rust app."
category: "Utilities"
tags:
  - keyboard
  - audio
  - customization
  - cross-platform
alternativeTo:
  - klack
repository: https://github.com/ZacharyL2/KeyEcho
website: https://keyecho.app
license: "AGPL-3.0"
licenseUrl: https://github.com/ZacharyL2/KeyEcho/blob/main/LICENSE
download: https://github.com/ZacharyL2/KeyEcho/releases
arch: both
homebrew: "keyecho"
freeDownload: true
featured: false
added: '2026-10-29'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/ZacharyL2/KeyEcho
  - https://github.com/ZacharyL2/KeyEcho/blob/main/LICENSE
  - https://github.com/ZacharyL2/KeyEcho/releases
  - https://keyecho.app
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/ZacharyL2/KeyEcho/main/src-tauri/icons/icon.icns
    credit: "KeyEcho contributors"
    license: "AGPL-3.0; upstream app icon, trademarks retained"
---

Turn any keyboard into a mechanical switch board as you type, with low-latency audio played locally on every keystroke. Built with Tauri, Rust, and Solid rather than Electron, KeyEcho predecodes active sound packs into shared memory buffers up to 10 MiB. Unlike Klack, which is macOS only, KeyEcho also ships for Windows and Linux. Mac builds cover Apple Silicon and Intel.

- Browse packs in a three-column grid, search with `/`, change packs with left or right arrows, and adjust volume with up or down arrows.
- Open Settings with `⌘,` to toggle open at login, pick a sounds folder, and manage licenses.
- Import your own WAV or OGG recordings as custom sound packs.
- Use free packs out of the box, or unlock optional Crafted Packs ($3.99 each, or $9.99 once for All Sounds Forever) with a license key.
- Install directly from GitHub releases or through Homebrew with `brew install --cask keyecho`.

KeyEcho needs operating system permission to listen for global keyboard events. The developer says it requires no account, keeps no cloud sync or typing analytics, and never uploads what you type.

On a fresh install without packs, KeyEcho downloads and selects a free pack, offering Retry if offline. Browsing checks your saved license key, and optional purchases or lost-key requests go through keyecho.app.
