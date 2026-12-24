---
name: "icns Creator"
summary: "Turns PNG, JPEG and other images into .icns or .iconset files, with optional shadow, rounded corners and padding."
category: "Utilities"
tags:
  - icons
  - files
  - native
repository: "https://github.com/alptugan/icns-creator"
website: "https://alptugan.github.io/icns-creator/"
license: "MIT"
licenseUrl: "https://github.com/alptugan/icns-creator/blob/main/LICENSE.md"
download: "https://github.com/alptugan/icns-creator/releases"
macos: "12"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/alptugan/icns-creator"
  - "https://github.com/alptugan/icns-creator/blob/main/LICENSE.md"
  - "https://github.com/alptugan/icns-creator/releases"
  - "https://alptugan.github.io/icns-creator/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/alptugan/icns-creator/main/icns%20creator/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "Alp Tugan"
    license: "MIT; upstream app icon, trademarks retained"
---

Drop a PNG, JPEG, GIF, TIFF, or PSD file onto the canvas to generate macOS app icons. Start from a square image that is at least 1024x1024 pixels, and open files with Cmd-O.

- Export either an `.iconset` bundle with a combined `.icns` file or individual `.icns` files from 16x16 to 1024x1024 using the native Save panel (Cmd-E).
- Toggle rounded squircle corners, a dual-layer shadow, and calibrated Apple icon padding (824 pixels inside 1024), or scale the image from 0.25x to 2.00x.
- Fill transparent backgrounds using preset swatches, a Colors popover with Hex and Opacity controls, or the built-in Image Eyedropper.
- Check alignment with the Apple Icon Grid (Cmd-G), swap canvas backdrops including your live desktop wallpaper, or open Dock Preview (Option-Cmd-D).
- Configure Preferences to remember the last open and save folders separately, or set fixed defaults.

The app requires macOS 12.0 or later. Exports run in the background with a status toast and a Reveal in Finder button.

The release download is not signed with an Apple Developer certificate, so macOS blocks the first launch. Open it once, then click Open Anyway under System Settings, Privacy & Security, or clear the quarantine attribute in Terminal. Skip the README's legacy option that disables Gatekeeper globally. If you prefer not to run an unsigned binary, open `icns creator.xcodeproj` in Xcode and build it yourself.
