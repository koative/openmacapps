---
name: "Driftwall"
summary: "Plays an MP4 or MOV file as a looping wallpaper behind the desktop icons, with playlists and a different video per display."
category: "Utilities"
tags:
  - wallpaper
  - video
  - desktop
  - menu-bar
alternativeTo: ["wallpaper-engine"]
repository: "https://github.com/dhitalkamal/driftwall"
website: "https://driftwall.kamaldhital.com/"
license: "MIT"
licenseUrl: "https://github.com/dhitalkamal/driftwall/blob/main/LICENSE"
download: "https://github.com/dhitalkamal/driftwall/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
homebrew: "dhitalkamal/tap/driftwall"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/dhitalkamal/driftwall"
  - "https://github.com/dhitalkamal/driftwall/blob/main/LICENSE"
  - "https://github.com/dhitalkamal/driftwall/releases/tag/v0.3.0"
  - "https://driftwall.kamaldhital.com/"
  - "https://github.com/dhitalkamal/homebrew-tap/blob/main/Casks/driftwall.rb"
  - "https://www.wallpaperengine.io/en"
assets:
  - path: ./assets/icon.png
    source: https://github.com/dhitalkamal/driftwall/blob/main/scripts/Driftwall.icns
    credit: Kamal Dhital
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Driftwall turns a video into your desktop background. Choose an MP4 or MOV file from the menu bar icon and it loops without a visible gap behind the desktop icons, while clicks pass through to the desktop as usual. Quitting the app brings back your normal wallpaper.

One video can span every display, or each display can get its own. Playlists rotate videos on a schedule, with optional shuffle. Settings cover fill, fit or stretch, volume, dimming and playback speed.

Playback pauses on battery power or when a fullscreen app is in front. With several displays, a fullscreen app on one of them mutes the wallpaper or pauses it, as you prefer. Driftwall needs neither Screen Recording nor Accessibility permission, because it detects fullscreen windows from their size alone. It has no Dock icon and can start at login.

Wallpaper Engine adds interactive scenes and a shared workshop of wallpapers and runs only on Windows. Driftwall sticks to your own video files on a Mac. It needs macOS 13 or later on Apple silicon or Intel. Version 0.3.0 is ad-hoc signed and not notarized, so the first launch needs a right-click and Open, and a Homebrew tap from the developer installs it too.
