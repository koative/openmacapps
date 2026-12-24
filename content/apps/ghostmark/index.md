---
name: "Ghostmark"
summary: "Persistent watermark drawn on your desktop for screen recordings and calls, with live date, time and user tokens."
category: "Productivity"
tags:
  - watermark
  - screen-recording
  - overlay
  - desktop
repository: "https://github.com/markksantos/Ghostmark"
website: "https://nosleeplab.com/apps/ghostmark"
license: "MIT"
licenseUrl: "https://github.com/markksantos/Ghostmark/blob/main/LICENSE"
download: "https://github.com/markksantos/Ghostmark/releases"
macos: "26"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/markksantos/Ghostmark"
  - "https://github.com/markksantos/Ghostmark/blob/main/LICENSE"
  - "https://github.com/markksantos/Ghostmark/releases"
  - "https://nosleeplab.com/apps/ghostmark"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/markksantos/Ghostmark/main/AppIcon.icns"
    credit: "Mark Santos"
    license: "MIT; upstream app icon, trademarks retained"
---

During screen recordings, video calls, or online classes, Ghostmark keeps a live watermark across every connected display so you do not have to burn one in after exporting. It creates a borderless, click-through window on each monitor and joins every Space.

- Combine custom text with an optional image or logo, tiled across the screen, centered, or pinned to any corner.
- Insert live {date}, {time}, {datetime}, {user}, and {host} tokens that update automatically.
- Adjust rotation, opacity, font, color, stroke, drop shadow, spacing, margin, offset, and brick-style stagger.
- Place the mark behind app windows, above normal windows, or above full-screen apps.
- Toggle the watermark from a menu bar icon with no Dock icon, and enable launch at login.

Ghostmark requires macOS 26 or later on Apple silicon. The release build is ad-hoc signed and not notarized, so macOS may report it as damaged until you run `xattr -cr /Applications/Ghostmark.app` once in Terminal. Building from source uses swiftc and does not require Xcode.

It asks for no Accessibility or Screen Recording access, and the developer says it makes no network calls, uses no telemetry, and needs no account. On first launch, macOS may prompt about local network access due to display enumeration; choosing Don't Allow has no effect.
