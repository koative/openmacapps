---
name: "DeskWeb"
summary: "Shows a web page, live sky or Mac dashboard as the wallpaper, with a different one on each display."
category: "Utilities"
tags:
  - wallpaper
  - live-wallpaper
  - widgets
  - desktop
  - menu-bar
alternativeTo:
  - wallpaper-engine
  - rainmeter
repository: "https://github.com/FernandoWahl/deskweb"
website: "https://github.com/FernandoWahl/deskweb"
license: "PolyForm-Noncommercial-1.0.0"
sourceAvailability: "source-available"
licenseNotes: "PolyForm Noncommercial 1.0.0: personal use, study, research, hobby projects and nonprofit work may use, change and share DeskWeb, keeping its copyright notice. Commercial use is not permitted. This is not an open-source licence."
licenseUrl: "https://github.com/FernandoWahl/deskweb/blob/main/LICENSE.md"
download: "https://github.com/FernandoWahl/deskweb/releases/latest"
freeDownload: true
macos: "13"
arch: both
notarized: false
homebrew: fernandowahl/tap/deskweb
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/FernandoWahl/deskweb"
  - "https://github.com/FernandoWahl/deskweb/blob/main/LICENSE.md"
  - "https://github.com/FernandoWahl/deskweb/releases/tag/v0.32.0"
assets:
  - path: ./assets/icon.png
    source: https://github.com/FernandoWahl/deskweb/blob/main/Resources/AppIcon.icns
    credit: DeskWeb contributors
    license: PolyForm-Noncommercial-1.0.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

DeskWeb puts a web page behind the icons on your desktop. It can be a site, a dashboard, a project on your own computer or an HTML file, and every display remembers its own address.

- Live Sky follows the real sun, moon and weather over ten landscapes. A Mac panel and a clock are included as well.
- The gallery has 43 widgets for things like the calendar, system load, GitHub and the status of coding agents. You can write more yourself.
- Control+Option+Command+I brings the page forward for mouse and keyboard, and the same keys send it back.
- Profiles change page and widgets together, by hand, by time or by Wi-Fi network.
- The page pauses when windows cover it, on battery or when the Mac is hot.

Wallpaper Engine is a Windows program with a large library of finished scenes, while DeskWeb shows whatever a browser can. Rainmeter fills a similar role for desktop gauges, also on Windows.

Any page you set runs constantly and connects to its own servers. Choose sites you trust. Permissions such as location, calendar, reminders and control of Mail are requested only by the features that use them, and keys for GitHub or GitLab are kept by the app and never passed to the widgets. Coding agents can change the desktop through MCP if you allow it.

Version 0.32.0 is a universal build for Apple silicon and Intel with macOS 13 or later. It is signed only locally and not notarized, so every version has to be approved. The Homebrew cask removes the quarantine mark for you, which skips that check by macOS. The app is available in English, Portuguese and Spanish, and part of the documentation is in Portuguese.
