---
name: "Vasa"
summary: "Local-first infinite canvas for macOS where notes, images, links, audio, video and ink share one zoomable board."
category: "Productivity"
tags:
  - whiteboard
  - notes
  - local-first
  - pinboards
alternativeTo:
  - onenote
  - miro
  - goodnotes
repository: "https://github.com/timurverevkin/Vasa"
website: "https://github.com/timurverevkin/Vasa"
license: "Apache-2.0"
licenseUrl: "https://github.com/timurverevkin/Vasa/blob/main/LICENSE"
download: "https://github.com/timurverevkin/Vasa/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/timurverevkin/Vasa"
  - "https://github.com/timurverevkin/Vasa/blob/main/LICENSE"
  - "https://github.com/timurverevkin/Vasa/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/timurverevkin/Vasa/main/macos/Vasa/Vasa/Assets.xcassets/AppIcon.appiconset/1024.png"
    credit: "Timur Verevkin"
    license: "Apache-2.0; upstream app icon, trademarks retained"
---

Spread notes, images, links, and media across a single zoomable board instead of juggling browser tabs and folders. Text, sticky notes, images, links, audio clips, video, YouTube embeds, folders, shortcuts, and freehand ink all behave as cards on the same canvas. Cards snap together using vertical and horizontal alignment guides with equal-gap detection. Audio cards show waveforms with playback controls, and a minimap tracks boards that grow past the viewport.

A dedicated drawing toolbar puts the pen, eraser, color, and thickness controls together. You can scale groups proportionally, rename them in place, tick off redrawn checklists, and flip through project covers in the sidebar without opening each project. Each project is a single file. The library lives under ~/Documents/Vasa Library, and existing projects convert on first launch.

As a local-first option next to Miro, Vasa needs no account and runs outside a browser. Nothing leaves your Mac unless you enable optional AI features in Settings by supplying your own provider key, such as DeepSeek. Additional AI providers and deeper prompt workflows over board content are still being wired up.

The prebuilt download requires macOS 14 or later on Apple silicon, and if you build from source, you need macOS 14 or later and Xcode 15 or later. The build script accepts arm64 and x86_64. The released DMG is Apple silicon only.
