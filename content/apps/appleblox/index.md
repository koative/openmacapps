---
name: "AppleBlox"
summary: "Launches Roblox with your own Fast Flags, fonts, mods, server region and Discord status."
category: "Games"
tags:
  - games
  - launcher
  - gaming
  - customization
repository: "https://github.com/AppleBlox/appleblox"
website: "https://appleblox.com/"
license: "GPL-3.0"
licenseUrl: "https://github.com/AppleBlox/appleblox/blob/main/LICENSE"
download: "https://github.com/AppleBlox/appleblox/releases/tag/0.9.0"
freeDownload: true
macos: "10.13"
arch: both
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/AppleBlox/appleblox"
  - "https://github.com/AppleBlox/appleblox/blob/main/LICENSE"
  - "https://github.com/AppleBlox/appleblox/releases/tag/0.9.0"
  - "https://docs.appleblox.com/"
  - "https://docs.appleblox.com/guide/getting-started"
  - "https://docs.appleblox.com/guide/faq"
  - "https://appleblox.com/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/AppleBlox/appleblox/releases/tag/0.9.0
    credit: AppleBlox contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

AppleBlox starts Roblox on the Mac and applies your settings on the way. It was inspired by Bloxstrap, which does this on Windows. Roblox itself is still required, and AppleBlox can download it if it is missing.

- Mods replace the font, the cursor, icon colors and other files. Originals are backed up first.
- Fast Flags change engine settings. Roblox now accepts only the flags on its own list, and AppleBlox marks the ones that will have no effect.
- The frame rate limit can be lifted.
- Recent games and your play history appear on the home page, with a button to rejoin the last server.
- Discord can show what you are playing.
- Several Roblox accounts can be stored and switched.

Signing in is optional, but recent games and region selection need it. The login cookie is kept in the macOS Keychain and sent only to roblox.com, according to the project. Region selection also sends details of the game servers you join to the RoValra service. Accessibility permission is requested so the app can move and resize the Roblox window. The FAQ explains that no code is injected into Roblox, but it gives no promise about bans.

Version 0.9.0 is published as a prerelease. Its disk image holds an unsigned installer package, and the installer removes the quarantine mark from the app, so macOS does not check it on first launch. The universal build runs on Apple silicon and Intel. macOS 10.13 is the minimum, and the project recommends macOS 13 or later.
