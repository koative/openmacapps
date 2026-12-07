---
name: "GlowInk"
summary: "Draws glowing ink over any window that fades out together when you pause, for pointing at slides and PDFs."
category: "Productivity"
tags:
  - annotation
  - drawing
  - presentations
  - overlay
  - menu-bar
  - keyboard-shortcuts
repository: "https://github.com/priyanshu091/GlowInk"
website: "https://priyanshu091.github.io/GlowInk/"
license: "MIT"
licenseUrl: "https://github.com/priyanshu091/GlowInk/blob/main/LICENSE"
download: "https://github.com/priyanshu091/GlowInk/releases/latest"
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-08"
verified: "2026-12-08"
sources:
  - "https://github.com/priyanshu091/GlowInk"
  - "https://github.com/priyanshu091/GlowInk/blob/main/LICENSE"
  - "https://github.com/priyanshu091/GlowInk/releases/tag/v1.0.1"
  - "https://priyanshu091.github.io/GlowInk/"
  - "https://github.com/koative/openmacapps/issues/111"
assets:
  - path: ./assets/icon.png
    source: https://github.com/priyanshu091/GlowInk/blob/main/docs/assets/glowink-icon.png
    credit: GlowInk contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

GlowInk lets you draw glowing strokes over whatever is on screen and then clears them by itself. Press Control-Option-D or click On/Off in the floating toolbar to enter Drawing Mode, then mark up a slide, a PDF or a browser window with a mouse, trackpad or pen tablet. When you stop drawing, all the marks fade out together. Start a new stroke during the fade and the remaining ink comes back.

- The shared timeout runs from 1 to 60 seconds, or Unlimited, with the fade counted inside it.
- The floating toolbar sets colour, thickness and timeout, and has undo, redo and clear.
- Settings adjusts the glow, core and opacity of the pen on a test canvas.
- Shortcuts for toggling, clearing, undo, redo and the toolbar can be reassigned.

Leaving Drawing Mode with Esc clears the ink by default. A tablet works only if its driver sends standard macOS drag events. Some protected system surfaces and full-screen setups block the overlay, so a normal window is the safer target. GlowInk asks for no Accessibility, Input Monitoring or Screen Recording permission, and the developer says it has no telemetry or network service.

Version 1.0.1 runs on Apple silicon Macs with macOS 14 or later; there is no Intel build. It is ad hoc signed and not notarized, so macOS may block the first launch. The release includes SHA-256 checksums, and the README covers building it yourself with Swift Package Manager.
