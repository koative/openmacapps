---
name: "MagicWall"
summary: "Plays your own video files as the desktop wallpaper, with a different clip on each display and a lock screen extension."
category: "Utilities"
tags:
  - wallpaper
  - live-wallpaper
  - video
  - desktop
  - menu-bar
alternativeTo:
  - wallpaper-engine
repository: "https://github.com/davidullo/magicwall"
website: "https://magicwall.davide.fyi"
license: "MIT"
licenseUrl: "https://github.com/davidullo/magicwall/blob/main/LICENSE"
download: "https://github.com/davidullo/magicwall/releases/latest"
macos: "15"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/davidullo/magicwall"
  - "https://github.com/davidullo/magicwall/blob/main/LICENSE"
  - "https://github.com/davidullo/magicwall/releases/tag/v0.5.2"
  - "https://magicwall.davide.fyi"
assets:
  - path: ./assets/icon.png
    source: https://github.com/davidullo/magicwall/releases/download/v0.5.2/MagicWall-0.5.2.zip
    credit: MagicWall contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

MagicWall plays videos as your desktop background. Drag files or folders into its library, preview a clip full screen, and set it as the wallpaper on one display or another. Each display can play its own clip, and the choices come back after a restart.

The library makes posters for each video and keeps categories, favourites, search and renaming. A rotation can swap favourites every 1 to 60 minutes, either the same clip everywhere or a different one per screen, showing each once per cycle. On first launch the app offers five starter clips in two sizes, which download only if you accept.

- On macOS 26 a bundled wallpaper extension lets the system play your library on the lock screen.
- Optional pausing for Low Power Mode, heat, a locked screen or a covered desktop; it keeps playing on battery unless you turn that rule on.
- A menu bar item to pause, shuffle, pick favourites and stop.
- Editable theme colours, radii and gradients.

Wallpaper Engine draws from a large community workshop of animated and interactive wallpapers. MagicWall plays only the video files you bring.

Version 0.5.2 needs macOS 15 or later and is a universal build for Apple silicon and Intel, signed and notarized.
