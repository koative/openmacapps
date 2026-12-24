---
name: "JUMP"
summary: "Keyboard-driven clicking for macOS: press a shortcut, type the label of any clickable element, and it clicks."
category: "Productivity"
tags:
  - keyboard-shortcuts
  - keyboard
  - customization
  - native
repository: "https://github.com/alvaldes/jump"
website: "https://alvaldes.github.io/jump/"
license: "GPL-3.0"
licenseUrl: "https://github.com/alvaldes/jump/blob/main/LICENSE"
download: "https://github.com/alvaldes/jump/releases"
macos: "26"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/alvaldes/jump"
  - "https://github.com/alvaldes/jump/blob/main/LICENSE"
  - "https://github.com/alvaldes/jump/releases"
  - "https://alvaldes.github.io/jump/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/alvaldes/jump/main/JUMP/Resources/AppIcon.icon/Assets/logo-render.png"
    credit: "JUMP contributors"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Press Cmd+Shift+Space in any focused window to label every clickable element in that window. Type the label to click without a mouse, or hold a modifier key to right-click, double-click, or only move the pointer.

- Press Cmd+Shift+J to scroll the active window with Vim-style keys (`h`, `j`, `k`, `l`, `d`, `u`, `gg`, `G`) and Tab to switch areas.
- Press Cmd+Shift+F to search visible text via Accessibility, jumping to matches with Return; OCR fallback handles terminals, PDFs, or images when turned on.
- Exclude specific apps so JUMP leaves their shortcuts alone, and adjust hint themes, label sizes, or launch at login in Settings.
- Leave any mode automatically when window focus shifts via mouse, Cmd+Tab, or a window manager.

JUMP requires macOS 26 or later and Accessibility permission. Enabling optional OCR also requests Screen Recording, and captures stay in memory. Builds are not notarized, so macOS blocks the first launch until you click Open Anyway under System Settings, Privacy & Security. Source builders should sign with an Apple Development certificate, because ad-hoc signatures reset Accessibility after each rebuild.

The developer says JUMP collects no analytics or telemetry. Its only network request checks GitHub for new releases daily by default, adjustable to every six hours, weekly, or off.
