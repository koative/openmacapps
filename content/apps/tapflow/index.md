---
name: "Tapflow"
summary: "Menu-bar server that serves editable touch panels to a tablet browser on your Wi-Fi and injects the taps as Mac input."
category: "Utilities"
tags:
  - ipad
  - input
  - menu-bar
  - automation
repository: "https://github.com/Alienwang1980/tapflow"
website: "https://tapflow.work"
license: "MIT"
licenseUrl: "https://github.com/Alienwang1980/tapflow/blob/main/LICENSE"
download: "https://github.com/Alienwang1980/tapflow/releases/latest"
macos: "15"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Alienwang1980/tapflow"
  - "https://github.com/Alienwang1980/tapflow/blob/main/LICENSE"
  - "https://github.com/Alienwang1980/tapflow/releases"
  - "https://tapflow.work"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Alienwang1980/tapflow/main/icons/AppIcon.icns"
    credit: "Tapflow contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Open your Mac's IP address on port 8082 in a tablet or phone browser to control your Mac over Wi-Fi. Tapflow runs from the menu bar and needs no tablet app; it supports adding the page to your home screen.

Build panels in the drag-and-drop editor at `http://localhost:8082/editor`, with grouping, undo, device presets, and custom colors, icons, and sounds. Two preset profiles (`Keyboard.json` and `vibe.json`) ship alongside the app.

- Input widgets send single keys, multi-key macros, Unicode text macros, and trackpad gestures.
- Window controls offer live thumbnails grouped by app, a five-zone click pad, joystick-style swipe snapping, and a Dock panel.
- Audio widgets include volume sliders, microphone mute with optional level rings, and device pickers.
- System widgets switch profiles (manually or per app) and display a DeepSeek API balance every 30 seconds.

Tapflow runs on macOS only and requires Accessibility and Screen Recording permissions; Microphone access is optional for audio levels. Your firewall must allow port 8082 for local Wi-Fi devices to connect over HTTP and WebSocket. Because the release is Developer ID signed but not notarized, choose Open Anyway in Privacy & Security on the first launch.
