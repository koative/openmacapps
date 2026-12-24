---
name: "AI Monitor"
summary: "Mac companion for a USB-connected ESP32 desk display that shows AI usage limits read through the CodexBar CLI."
category: "Utilities"
tags:
  - usage-tracking
  - hardware
  - monitoring
  - menu-bar
repository: "https://github.com/tobymarks/esp32-ai-monitor"
website: "https://tobymarks.github.io/esp32-ai-monitor/"
license: "MIT"
licenseUrl: "https://github.com/tobymarks/esp32-ai-monitor/blob/main/LICENSE"
download: "https://github.com/tobymarks/esp32-ai-monitor/releases/tag/app-v1.32.0"
macos: "14"
arch: both
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/tobymarks/esp32-ai-monitor"
  - "https://github.com/tobymarks/esp32-ai-monitor/blob/main/LICENSE"
  - "https://github.com/tobymarks/esp32-ai-monitor/releases"
  - "https://tobymarks.github.io/esp32-ai-monitor/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/tobymarks/esp32-ai-monitor/releases/download/app-v1.32.0/AIMonitor.dmg
    credit: AI Monitor contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Keep Claude, ChatGPT, Antigravity, Gemini CLI, GitHub Copilot, and Cursor usage limits on a desk screen instead of a browser tab. You plug an ESP32 display into your Mac over USB, and AI Monitor sends current limits there.

It supports a 2.8" Cheap Yellow Display (CYD) or a square 4" Guition ESP32-S3-4848S040. You can set up to eight provider or clock windows, tap the screen to switch views, and pick Classic, Neon Coast, or Office 98 skins per device. An intelligent mode surfaces a window when usage jumps five percentage points, crosses 80%, 90%, or 100%, or resets. It also offers a standby clock, ChatGPT credit badges, per-device orientation and brightness, a menu bar switcher, and firmware flashing. Display plugins and a Claude Code window remain in development.

The app cannot run alone. You need a supported board, a USB data cable, macOS 14 or later on Apple Silicon or Intel, and CodexBar with a provider enabled. Pick an `app-v` release on GitHub because the latest release is a Windows build. Flashing firmware over USB resets device settings and saved Wi-Fi credentials. Skins require firmware 2.25.0 or later with Mac app 1.34.0 or later.

Usage data travels only over USB; CodexBar contacts AI providers, not AI Monitor. The Mac app checks GitHub Releases for updates and is signed and notarized by Apple. Optional plugins are unsigned and fetch HTTPS JSON data, while Claude Code hooks post locally to `127.0.0.1`.
