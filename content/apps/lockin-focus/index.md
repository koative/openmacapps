---
name: "Lockin"
summary: "Focus blocker that closes listed websites and apps during timed sessions and comes back if force-quit."
category: "Productivity"
tags:
  - focus
  - timer
  - pomodoro
repository: "https://github.com/sigma-prog/lockin"
website: "https://github.com/sigma-prog/lockin"
license: "MIT"
licenseUrl: "https://github.com/sigma-prog/lockin/blob/main/LICENSE"
download: "https://github.com/sigma-prog/lockin/releases/latest"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/sigma-prog/lockin"
  - "https://github.com/sigma-prog/lockin/blob/main/LICENSE"
  - "https://github.com/sigma-prog/lockin/releases/latest"
assets:
  - path: ./assets/icon.png
    source: https://github.com/sigma-prog/lockin/releases/download/v1.0.0/Lockin.zip
    credit: Lockin contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

When a focus timer is running, Lockin kills listed apps immediately with `SIGKILL` and closes blocked tabs in Safari and Google Chrome. It reads tab URLs through Apple Events, so it needs no browser extension, VPN profile, or root password.

Because it runs in user space, Lockin avoids installing a root daemon or local proxy. On first launch, macOS asks for permission to control System Events and your browsers so it can inspect tab URLs.

- A `launchd` supervisor restarts the app within one second after a force-quit in Activity Monitor or Terminal.
- A CPU hardware clock (`mach_continuous_time`) blocks attempts to cheat the timer by advancing the system clock.
- Shortcut interception swallows `Cmd + Q` and disables the red window close button while a session is locked.
- Direct process and Apple Event blocking works alongside VPNs and encrypted DNS.

The prebuilt release zip supports Apple silicon only; Intel Macs require compiling from source with `swiftc`. To get past Gatekeeper on the release build, the release notes instruct you to strip quarantine attributes with `xattr -cr /Applications/Lockin.app`.
