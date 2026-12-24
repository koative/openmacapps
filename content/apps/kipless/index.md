---
name: "Kipless"
summary: "Keeps your Mac or its display awake for a set time without changing your normal sleep settings."
category: "Utilities"
tags:
  - sleep
  - menu-bar
  - display
alternativeTo:
  - amphetamine
repository: "https://github.com/ShiinaLabs/Kipless"
website: "https://github.com/ShiinaLabs/Kipless"
license: "MPL-2.0"
licenseUrl: "https://github.com/ShiinaLabs/Kipless/blob/main/LICENSE"
download: "https://github.com/ShiinaLabs/Kipless/releases/latest"
macos: "14"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/ShiinaLabs/Kipless"
  - "https://github.com/ShiinaLabs/Kipless/blob/main/LICENSE"
  - "https://github.com/ShiinaLabs/Kipless/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/ShiinaLabs/Kipless/releases/download/v1.2.1/Kipless.dmg"
    credit: "Kipless contributors (ShiinaLabs)"
    license: "MPL-2.0; upstream app icon, trademarks retained"
---

When a long download, build, render, or local server needs your Mac awake, Kipless holds it there from the menu bar. Sessions run for 15 minutes, 30 minutes, 1 hour, 2 hours, or until you stop them, and quitting ends the session. Outside a session, your sleep settings stay unchanged.

System mode keeps the Mac awake while the display sleeps on its usual schedule, and Display mode keeps both on. Closed Lid mode keeps the Mac running with the lid shut and turns off the built-in display when no external display is connected. That mode requires a background helper you approve once in System Settings › General › Login Items. The helper accepts only three fixed `pmset` operations and restores the setting afterward, and Settings shows its approval status.

Optional thermal protection for Closed Lid mode starts off by default. When enabled, it ends a session after the lid stays closed at or above your chosen thermal pressure threshold (Earlier, Standard, or Later) for 60 continuous seconds. It restores normal sleep behavior and does not restart the session once the Mac cools down.

Kipless requires macOS 14 (Sonoma) or later, and builds are signed and notarized by Apple. The developer states it has no account, analytics, telemetry, or crash reporting. Its only network request is an update check, with automatic checks off until you turn them on. As an MPL-2.0 alternative to Amphetamine, it stays open source.
