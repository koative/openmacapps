---
name: "Stop Stutter"
summary: "Turns off Apple's peer-to-peer Wi-Fi (AWDL) while chosen game-streaming apps run, which can help when AWDL causes stutter."
category: "Utilities"
tags:
  - streaming
  - network
  - gaming
  - wi-fi
repository: "https://github.com/burakgon/stop-stutter"
website: "https://github.com/burakgon/stop-stutter"
license: "MIT"
licenseUrl: "https://github.com/burakgon/stop-stutter/blob/main/LICENSE"
download: "https://github.com/burakgon/stop-stutter/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/burakgon/stop-stutter"
  - "https://github.com/burakgon/stop-stutter/blob/main/LICENSE"
  - "https://github.com/burakgon/stop-stutter/releases"
assets:
  - path: ./assets/icon.png
    source: https://github.com/burakgon/stop-stutter/releases/download/v0.1.0/StopStutter-0.1.0-universal.zip
    credit: Stop Stutter contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

If a game stream stutters every few seconds on strong Wi-Fi, Stop Stutter disables the `awdl0` peer-to-peer interface while your client runs. Your regular Wi-Fi stays connected, and the helper switches AWDL back on once the last selected app quits.

- Includes presets for Moonlight, GeForce NOW, Punktfunk, Parsec, and Steam Link, plus a picker for any other `.app` bundle.
- Supports Auto, Always on, and Off modes, matching apps by bundle identifier so moving or renaming them keeps rules intact.
- Listens for kernel interface notifications to disable revived AWDL right away, backed by a one-second check and ten-second leases.
- Uses a recovery marker so `awdl0` is restored after a helper crash, releases boost on sleep or user switch, and documents a manual `ifconfig` command.
- Keeps app choices in local preferences with no accounts, analytics, or ads; activity history stays in memory only.

AirDrop, peer-to-peer AirPlay, and some Continuity features may stop working while AWDL is off. The app tracks whether a client is running rather than active streaming, so backgrounded apps keep it active. It targets AWDL-related jitter only and does not guarantee measured latency or frame-rate gains.

Stop Stutter requires macOS 14 or later on Apple silicon or Intel, with Liquid Glass styling needing macOS 26. After opening the notarized app, you must approve its helper under System Settings, Login Items & Extensions.
