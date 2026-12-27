---
name: Selkie
summary: Turns the edges of your trackpad into volume and brightness sliders while you hold a key.
category: Utilities
tags:
  - trackpad
  - gestures
  - volume
  - brightness
  - menu-bar
repository: https://github.com/Yvsleyen00941/Selkie
website: https://yorben.me/selkie/
license: MIT
licenseUrl: https://github.com/Yvsleyen00941/Selkie/blob/main/LICENSE
download: https://github.com/Yvsleyen00941/Selkie/releases/latest
freeDownload: true
macos: '26'
arch: both
notarized: false
homebrew: yvsleyen00941/tap/selkie
featured: false
added: '2026-12-27'
verified: '2026-12-27'
sources:
  - https://github.com/Yvsleyen00941/Selkie
  - https://github.com/Yvsleyen00941/Selkie/blob/37a85ce417188c5096d50992e0e05341ec015887/README.md
  - https://github.com/Yvsleyen00941/Selkie/blob/37a85ce417188c5096d50992e0e05341ec015887/PRIVACY.md
  - https://github.com/Yvsleyen00941/Selkie/blob/main/LICENSE
  - https://github.com/Yvsleyen00941/Selkie/releases/tag/v0.1.0
  - https://yorben.me/selkie/
assets:
  - path: ./assets/volume.webp
    source: https://github.com/Yvsleyen00941/Selkie/blob/37a85ce417188c5096d50992e0e05341ec015887/docs/volume.webp
    credit: Yorben (Yvsleyen00941)
    license: MIT
  - path: ./assets/icon.png
    source: https://github.com/Yvsleyen00941/Selkie/blob/37a85ce417188c5096d50992e0e05341ec015887/Selkie/Assets.xcassets/AppIcon.appiconset/icon_256x256@2x.png
    credit: Yorben (Yvsleyen00941)
    license: MIT; upstream app icon, trademarks retained
screenshots:
  - src: ./assets/volume.webp
    alt: Selkie's picture of the trackpad, with four buttons along the top, a brightness slider on the left and volume on the right.
    source: https://github.com/Yvsleyen00941/Selkie/blob/37a85ce417188c5096d50992e0e05341ec015887/docs/volume.webp
    credit: Yorben (Yvsleyen00941)
icon: ./assets/icon.png
---

Hold the right Command key and slide a finger along the edge of your trackpad. The right edge changes the volume and the left edge the brightness, with a small bar at the bottom of the screen showing the level. Let go of the key, and the trackpad works as it always did.

Four buttons sit along the top edge: play or pause, next track, Mission Control and screenshot. You can give them other jobs, such as mute, copy, paste or undo. The two sliders can trade places, and another key can take over from right Command. Nothing happens without that key, so an ordinary swipe near the edge stays an ordinary swipe.

The sliders and the standard buttons need no permission. Copy, paste and undo act inside other apps, so macOS asks before you can use them. Selkie never goes online.

Some limits to know first:

- It reads the trackpad and sets the brightness through private Apple frameworks, so a macOS update could break it for a while.
- It can't dim external displays that macOS itself can't dim, and many HDMI monitors have no volume to change.
- Version 0.1.0 is the first public release. The build runs on Apple silicon and Intel, but the developer could only test it on Apple silicon.

Selkie needs macOS 26 or later and a built-in trackpad or a Magic Trackpad. It is ad-hoc signed and not notarized. For the first launch, click Open Anyway under Privacy & Security in System Settings.
