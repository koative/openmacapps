---
name: "CapsNow"
summary: "Turns off macOS's 75 ms Caps Lock delay so quick taps register; a helper runs at login, then quits."
category: "Utilities"
tags:
  - keyboard
  - caps-lock
  - utilities
  - apple-silicon
repository: "https://github.com/fratayaydn/capsnow"
website: "https://fratayaydn.github.io/capsnow/"
license: "MIT"
licenseUrl: "https://github.com/fratayaydn/capsnow/blob/main/LICENSE"
download: "https://github.com/fratayaydn/capsnow/releases/latest"
macos: "13"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/fratayaydn/capsnow"
  - "https://github.com/fratayaydn/capsnow/blob/main/LICENSE"
  - "https://github.com/fratayaydn/capsnow/releases"
  - "https://fratayaydn.github.io/capsnow/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/fratayaydn/capsnow/main/Resources/AppIcon.icns"
    credit: "fratayaydn"
    license: "MIT; upstream app icon, trademarks retained"
---

If quick taps on Caps Lock drop out and leave your typing in the wrong case, CapsNow removes the 75-millisecond delay macOS enforces on Apple keyboards. It writes the system's own `CapsLockDelayOverride` property using public macOS APIs, the same override available through `hidutil`.

Because macOS resets that override on restart, a small login helper applies it when you log in and whenever a keyboard connects, then quits within two seconds. No menu bar icon stays open, and no extra permission is requested during install.

- Works across built-in, USB, and Bluetooth keyboards, including keyboards you reconnect later.
- Switching it off restores macOS's default delay right away, including removing any override set by other tools like `hidutil`.
- Includes command-line flags on the `capsnowd` helper to inspect the current delay (`--status`) or turn the override off (`--off`).
- Builds from source with Xcode Command Line Tools and is also available through Homebrew.

CapsNow requires an Apple silicon Mac running macOS 13 Ventura or later. It never checks for updates automatically; clicking Check for Updates sends one request to `api.github.com` containing only the app name and version. Downloaded updates install only if signed with the same Developer ID and notarized by Apple. If you delete CapsNow without switching it off first, the override stays active until the next restart.
