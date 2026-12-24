---
name: "Dopamine"
summary: "Keeps a Mac awake from the menu bar and switches off the internal display backlight when the lid closes."
category: "Utilities"
tags:
  - sleep
  - battery
  - menu-bar
  - native
alternativeTo:
  - amphetamine
repository: "https://github.com/UniversalSDK/Dopamine"
website: "https://dopamine.33rd.pro"
license: "MIT"
licenseUrl: "https://github.com/UniversalSDK/Dopamine/blob/main/LICENSE"
download: "https://github.com/UniversalSDK/Dopamine/releases/latest"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/UniversalSDK/Dopamine"
  - "https://github.com/UniversalSDK/Dopamine/blob/main/LICENSE"
  - "https://github.com/UniversalSDK/Dopamine/releases/latest"
  - "https://dopamine.33rd.pro"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/UniversalSDK/Dopamine/main/Resources/AppIcon.icns"
    credit: "Alexey / UniversalSDK"
    license: "MIT; upstream app icon, trademarks retained"
---

Close your MacBook lid during a long compile, render, or download while keeping the screen dark. Dopamine holds your Mac awake from the menu bar. It uses DisplayServices and IOKit calls that the developer says drop the internal display backlight to 0.0 nits when the lid shuts.

Unlike Amphetamine, which leaves the screen powered on behind a closed lid, Dopamine shuts the backlight off. Lifting the lid restores brightness right away. You can pick from six SF Symbols menu bar icons, and the timer stays responsive while menus or notification sheets are open.

- Keep the Mac awake indefinitely, for 15, 30, or 45 minutes, for one or two hours, or for a custom time.
- Set a battery threshold so the app drops its sleep assertion when charge gets low.
- Switch between eleven translated languages covering timer pickers, badges, extenders, and auto-quit prompts.
- Install via the Homebrew cask in the project tap, or build it from source with the included scripts.

Releases are signed with an Apple Developer ID, notarized by Apple, and built with the Hardened Runtime. The developer states the app uses no telemetry without consent and has zero idle CPU overhead. Note that the README targets Apple Silicon Macs, while the latest release notes list both Apple Silicon and Intel.
