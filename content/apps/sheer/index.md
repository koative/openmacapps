---
name: "Sheer"
summary: "Makes the macOS 15 Sequoia menu bar transparent so the wallpaper runs to the top edge, as on macOS 26."
category: "Utilities"
tags:
  - menu-bar
  - customization
  - wallpaper
  - desktop
repository: "https://github.com/AzurLiu/sheer"
website: "https://github.com/AzurLiu/sheer"
license: "MIT"
licenseUrl: "https://github.com/AzurLiu/sheer/blob/main/LICENSE"
download: "https://github.com/AzurLiu/sheer/releases/latest"
macos: "11"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/AzurLiu/sheer"
  - "https://github.com/AzurLiu/sheer/blob/main/LICENSE"
  - "https://github.com/AzurLiu/sheer/releases/latest"
assets:
  - path: ./assets/icon.png
    source: https://github.com/AzurLiu/sheer/blob/main/docs/icon.png
    credit: Sheer contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Sheer removes the frosted background from the menu bar on macOS 15 Sequoia, so your wallpaper shows through to the top of the screen the way it does on macOS 26. Open it once, grant the permissions it lists, and the change stays in place with nothing to configure.

It draws its own copy of the menu titles, the Apple logo and the selection highlight at the exact size and position of the real ones, while clicks pass straight through to the system menu bar. Menu titles take the same light or dark color as the status items, as on newer systems.

- Wallpaper changes are picked up with a short crossfade, including Dynamic wallpapers read from their files.
- Switching Spaces, Mission Control, unlocking and an auto-hiding menu bar move the bar the way macOS does.
- Full-screen apps and status items are left alone.
- The menu follows the system language: English, Simplified Chinese or Traditional Chinese.

Accessibility permission is always needed, and Screen Recording only for live wallpapers such as Sequoia's default. On macOS 26 and later Sheer says it is not needed and quits. Builds for macOS 11 to 13 are untested. The Universal app is not notarized, so the first launch needs Open Anyway in Privacy and Security settings; later versions update themselves after checking the app's own signature.
