---
name: "Peek"
summary: "Shows CPU, memory, ports, battery and temperatures from the menu bar, with a disk treemap and an uninstaller that uses the Trash."
category: "Utilities"
tags:
  - system-monitor
  - disk-usage
  - uninstaller
  - ports
  - menu-bar
alternativeTo: ["istat-menus", "daisydisk", "appcleaner"]
repository: "https://github.com/athlan20/peek"
website: "https://peek.yuntianyou.cc"
license: "MIT"
licenseUrl: "https://github.com/athlan20/peek/blob/main/LICENSE"
download: "https://github.com/athlan20/peek/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
homebrew: "athlan20/tap/peek"
featured: false
added: "2026-12-21"
verified: "2026-12-21"
sources:
  - "https://github.com/athlan20/peek"
  - "https://github.com/athlan20/peek/blob/main/LICENSE"
  - "https://github.com/athlan20/peek/releases/tag/v0.1.23"
  - "https://github.com/athlan20/homebrew-tap/blob/main/Casks/peek.rb"
  - "https://github.com/koative/openmacapps/issues/140"
screenshots:
  - src: ./assets/screenshot.png
    alt: "Peek's menu bar panel with CPU, memory, storage, network ports, battery and temperature tiles."
    source: https://github.com/athlan20/peek/blob/3f4562e6bdbe292fa33b5c8e6666c84a2db115bc/screenshots/main.png
    credit: Peek contributors
assets:
  - path: ./assets/screenshot.png
    source: https://github.com/athlan20/peek/blob/3f4562e6bdbe292fa33b5c8e6666c84a2db115bc/screenshots/main.png
    credit: Peek contributors
    license: MIT
  - path: ./assets/icon.png
    source: https://github.com/athlan20/peek/releases/download/v0.1.23/Peek-0.1.23-arm64.dmg
    credit: Peek contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Peek lives in the menu bar and opens a panel of tiles for CPU, memory, storage, network, battery and temperatures. The CPU and memory tiles show the busiest apps, the network tile lists listening ports with the process behind each, and a port's process can be ended after you confirm. Fan speed and temperatures come from read-only sensor calls.

The storage window draws your folders as a treemap, with separate tabs for the caches of AI coding tools such as Claude Code, Codex and Ollama and for old files in Downloads. The uninstaller finds an app's leftover files and moves the app and those files to the Trash, so nothing is deleted outright. Full Disk Access is optional and gives a more complete scan. In one free app it covers ground that people usually split between iStat Menus, DaisyDisk and AppCleaner.

Three extra modules are off until you turn them on: screenshots with annotation, text recognition and scrolling capture, a Command-Tab switcher that jumps by first letter, and a highlight that finds the pointer. The screenshot module needs Screen Recording, and the switcher needs Accessibility and watches the keyboard while it is on.

Version 0.1.23 has separate builds for Apple silicon and Intel and needs macOS 14 or later. It is signed with the developer's own certificate and not notarized, so macOS blocks the first launch until you allow it in Privacy & Security. Peek checks GitHub for updates once a day, which you can turn off. Its updater installs new versions without the download warning and skips the checksum check if the checksum file is missing. There is no analytics or telemetry.
