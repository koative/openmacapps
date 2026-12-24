---
name: "Sentry"
summary: "Watches lid, network and power state while you step away, then records camera video and sounds an alarm on change."
category: "Privacy & security"
tags:
  - security
  - monitoring
  - camera
  - privacy
repository: "https://github.com/Lakr233/Sentry"
website: "https://github.com/Lakr233/Sentry"
license: "MIT"
licenseUrl: "https://github.com/Lakr233/Sentry/blob/main/LICENSE"
download: "https://github.com/Lakr233/Sentry/releases/latest"
macos: "13"
notarized: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Lakr233/Sentry"
  - "https://github.com/Lakr233/Sentry/blob/main/LICENSE"
  - "https://github.com/Lakr233/Sentry/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Lakr233/Sentry/main/Sentry/Assets.xcassets/AppIcon.appiconset/icon-512%402x.png"
    credit: "Lakr Aream"
    license: "MIT; upstream app icon, trademarks retained"
---

When you leave your Mac unattended in a coffee shop, turn on Sentry mode before stepping away. It tracks lid position, network connectivity, and power connection in real time, then reacts to state changes.

You can buy it on the Mac App Store or build it free from source under the MIT license. The README advises watching only your own devices and following local recording and monitoring laws.

- Video recording captures clips with the camera when triggered.
- Sound alarms play if the Mac detects a change.
- Push notifications go out through Bark to alert you remotely.

Sentry requires macOS 13.0 or later and camera access permission. If someone shuts the lid quickly, macOS can sleep before an alarm or notification fires. To prevent that, the README suggests installing SleepHoldService via a curl-to-shell script or running sudo pmset -a disablesleep 1, then turning sleep back on with disablesleep 0. The download is signed and notarized by Apple.
