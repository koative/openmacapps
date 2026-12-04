---
name: "Another"
summary: "Mirrors and controls Android phones in Mac windows, with macros, notifications, a command-line tool and an MCP server."
category: "Utilities"
tags:
  - android
  - screen-mirroring
  - mcp
  - cross-platform
alternativeTo:
  - vysor
repository: "https://github.com/Zfinix/another"
website: "https://github.com/Zfinix/another"
license: "MIT"
licenseUrl: "https://github.com/Zfinix/another/blob/main/LICENSE"
download: "https://github.com/Zfinix/another/releases/latest"
macos: "10.15"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Zfinix/another"
  - "https://github.com/Zfinix/another/blob/main/LICENSE"
  - "https://github.com/Zfinix/another/releases/tag/v1.0.1"
  - "https://www.vysor.io/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Zfinix/another/releases/download/v1.0.1/Another_1.0.1_aarch64.dmg
    credit: Another contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Another shows an Android phone's screen in a Mac window and passes your clicks, scrolling and typing back to the phone. Plug a phone in over USB, or pair it over Wi-Fi with a QR code or a six-digit code, and pick it from the sidebar. Several phones can run at once, each in its own window, and the audio follows whichever window is in front.

The stream uses the scrcpy server on the phone and VideoToolbox decoding on the Mac. Phones on your Tailscale network and Android Studio emulators appear in the same list. Unlike Vysor, which also mirrors iPhones, Another handles Android phones only, and it adds macros and an MCP server.

- Phone notifications arrive as Mac notifications, with a Copy code button for one-time codes.
- Dropping an APK on the mirror installs it; other files go to the phone's Downloads folder.
- Macros record taps and swipes as readable steps that you can replay, rename and export.
- Screenshots, screen recordings and phone audio (Android 11 and later) are built in.

For automation, an `another` command controls the running app from Terminal. A local MCP server at port 7070 gives AI agents 24 tools, from reading the screen's accessibility tree to typing text and launching apps. It listens on localhost only, and you can switch it off.

Version 1.0.1 comes as separate Apple silicon and Intel disk images that need macOS 10.15 or later, and both are signed and notarized. The phone needs USB debugging turned on in Android's developer options.
