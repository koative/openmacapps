---
name: "BalanceKeeper"
summary: "Background agent that restores the left/right audio balance, centered or at a chosen point, when macOS shifts it."
category: "Utilities"
tags:
  - audio
  - headphones
  - system-controls
  - native
repository: "https://github.com/fratayaydn/balancekeeper"
website: "https://fratayaydn.github.io/balancekeeper/"
license: "MIT"
licenseUrl: "https://github.com/fratayaydn/balancekeeper/blob/main/LICENSE"
download: "https://github.com/fratayaydn/balancekeeper/releases/latest"
macos: "13"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/fratayaydn/balancekeeper"
  - "https://github.com/fratayaydn/balancekeeper/blob/main/LICENSE"
  - "https://github.com/fratayaydn/balancekeeper/releases/latest"
  - "https://fratayaydn.github.io/balancekeeper/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/fratayaydn/balancekeeper/main/Resources/AppIcon.icns"
    credit: "fratayaydn"
    license: "MIT; upstream app icon, trademarks retained"
---

When macOS shifts your left/right audio balance, often after volume key presses while the Mac is busy, one ear can stay quieter for days. BalanceKeeper puts the balance back to the center or to a point you pick on built-in speakers, headphones, Bluetooth, and USB devices.

It runs only on Apple silicon Macs with macOS 13 Ventura or later. Devices that expose only separate left and right channel volumes can lock only to the center. While BalanceKeeper is active, change the balance inside its settings window rather than System Settings, because it treats a System Settings change as drift and reverts it.

The app runs as a lightweight background agent with no menu bar icon and no polling. It sleeps until CoreAudio reports an output or balance change, uses about 3 MB of memory, and needs no permissions. Moving the app to the Trash removes both login items and quits the agent.

Releases are signed with a Developer ID and notarized by Apple. By default, an updater checks `api.github.com` daily and at login after about 20 hours or a macOS update, sending app name and version, and silently installs newer same-signed notarized builds. Turning off automatic installs stops scheduled checks; local builds use a self-signed certificate.
