---
name: "RustCast"
summary: "Open-source Rust popup launcher for apps, files, calculations and clipboard history; its author has stopped maintaining it."
category: "Productivity"
tags:
  - launcher
  - clipboard
  - menu-bar
alternativeTo:
  - raycast
repository: "https://github.com/MystikoLab/rustcast"
website: "https://rustcast.app/"
license: "MIT"
licenseUrl: "https://github.com/MystikoLab/rustcast/blob/master/LICENSE.md"
download: "https://github.com/MystikoLab/rustcast/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/MystikoLab/rustcast"
  - "https://github.com/MystikoLab/rustcast/blob/master/LICENSE.md"
  - "https://github.com/MystikoLab/rustcast/releases"
  - "https://rustcast.app/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/MystikoLab/rustcast/blob/master/assets/macos/RustCast.app/Contents/Resources/icon.icns"
    credit: "MystikoLab (Umang Surana)"
    license: "MIT; upstream app icon, trademarks retained"
---

Type a few letters in a popup box to launch installed apps, search local files through `mdfind`, run calculations, convert units, or look up emoji. You can navigate results with arrow keys or Ctrl+N and Ctrl+P.

The author created RustCast as an open-source alternative to avoid paying for Raycast, and you can also install it with Homebrew from a custom tap. Its settings live in a local TOML file at `~/.config/rustcast/config.toml`, which the app creates automatically with default options.

- Opens clipboard history, including rendered images, when you type `cbhist`.
- Runs custom shell scripts with variable arguments and controls Spotify playback.
- Sends a query to Google when you end it with `?` and press Enter.
- Offers configurable themes, colors, and blurred or transparent backgrounds, plus a settings panel and tray icon.

Development has stopped: the author calls the project retired and points users to Floe or Tourbillon instead, though repository commits still appeared in November 2026. Plugin support is only partially implemented, and planned features such as popup notes, a hyperkey, and browser tab switching remain unfinished. RustCast is a universal MIT-licensed build for Apple silicon and Intel Macs on macOS 13 or later. The build is notarized, so macOS opens it normally.
