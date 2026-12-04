---
name: "WaifuX"
summary: "Browses anime-style wallpapers, live wallpapers and anime episodes from online sources and sets them on the desktop."
category: "Utilities"
tags:
  - wallpaper
  - desktop
  - anime
  - streaming
  - icons
alternativeTo: ["wallpaper-engine"]
repository: "https://github.com/jipika/WaifuX"
website: "https://jipika.github.io/WaifuX"
license: "GPL-3.0"
licenseUrl: "https://github.com/jipika/WaifuX/blob/main/LICENSE"
download: "https://github.com/jipika/WaifuX/releases/latest"
macos: "14.4"
arch: both
notarized: true
homebrew: "jipika/waifux/waifux"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/jipika/WaifuX"
  - "https://github.com/jipika/WaifuX/blob/main/LICENSE"
  - "https://github.com/jipika/WaifuX/blob/main/README.en.md"
  - "https://github.com/jipika/WaifuX/releases/tag/v38.0.164"
  - "https://github.com/jipika/homebrew-waifux/blob/main/Casks/waifux.rb"
  - "https://jipika.github.io/WaifuX"
assets:
  - path: ./assets/icon.png
    source: https://github.com/jipika/WaifuX/blob/main/Assets.xcassets/AppIcon.appiconset/icon_512x512.png
    credit: WaifuX contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

WaifuX browses wallpapers and anime from several websites in one window and puts the picture you pick on your desktop. You search by keyword, tag, colour or resolution, then click to set a still or moving wallpaper, with a different one on each display if you like.

- Still wallpapers come from Wallhaven and 4K Wall, up to 8K.
- Live wallpapers come from MotionBGs and similar sources, and local wallpaper folders can be imported.
- An anime tab plays episodes found through video sources that you configure yourself.
- Icon Studio searches macOSicons, previews the result in the Dock and swaps app icons in batches, with a one-click restore.
- Favourites gather wallpapers and videos into a personal library.

The scraping rules live in a separate repository and update each time the app starts. When a source site changes its layout, only the rules need fixing, not the app. WaifuX hosts no content itself. Everything you stream and download comes from third-party sites.

Wallpaper Engine is Windows only. WaifuX has an experimental renderer, written in Rust on Metal, that draws scene and web wallpapers from Wallpaper Engine. It only reads Workshop items or files you already own, and you need your own Wallpaper Engine licence to use it.

Separate disk images for Apple silicon and Intel need macOS 14.4 or later, and the app is signed and notarized. The interface is available in Simplified Chinese, English, Japanese and Spanish. Users in mainland China may need a route to overseas sites, since Wallhaven is hosted abroad.
