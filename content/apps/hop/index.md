---
name: Hop
summary: A menu bar toolkit that bundles timers, to-dos, clipboard history, keep-awake and other small tools you switch on as needed.
category: Utilities
tags:
  - menu-bar
  - timer
  - clipboard
  - system-monitoring
  - window-management
repository: https://github.com/antonyshakirov/hop
website: https://hop.tools
license: MIT
licenseUrl: https://github.com/antonyshakirov/hop/blob/main/LICENSE
download: https://github.com/antonyshakirov/hop/releases
macos: "14"
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/antonyshakirov/hop
  - https://github.com/antonyshakirov/hop/blob/main/LICENSE
  - https://github.com/antonyshakirov/hop/releases
  - https://hop.tools
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/antonyshakirov/hop/main/assets/AppIcon.icns
    credit: Anton Shakirov and Hop contributors
    license: MIT repository asset; Hop name and logo retained by the project
---

When your menu bar gets crowded with single-purpose utilities, Hop puts them behind one icon and lets you switch each tool on or off.

Arrange enabled modules across up to four tabs in the panel. Turning a module off keeps its place and stops background work, with no keys or badges active.

- Timer and time tracker with work-rest cycles, a stopwatch, CSV or JSON export, and a to-do list with repeating reminders.
- System monitor with live load, memory, and battery charts, plus cooling controls where supported hardware exposes fans.
- Clipboard history for the last 100 to 300 items, skipping passwords, plus window snapping and a local file converter.
- Agent automation via a JSON task file, `hop://` links, and `hopctl mcp` for timers, tasks, and tracking.

Hop requires macOS 14 or later, with separate builds for Apple silicon and Intel, and the developer says it collects no telemetry. Turning on torrents downloads a separate signature-verified engine (about 26 MB) that listens only on a local port. MKV and WebM conversion downloads a small helper once. Closed-lid keep-awake and manual fan control use an administrator-approved background service that restores sleep and fans at 10% battery on battery power, on overheating, or if Hop quits. Updates wait until those modes stop and are verified with Ed25519.
