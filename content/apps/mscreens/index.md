---
name: "mSCREENS"
summary: "Arranges multi-screen setups, saves profiles and adjusts each screen's brightness, resolution and Dock from the menu bar."
category: "Utilities"
tags: ["displays", "multi-monitor", "menu-bar", "ddc", "profiles"]
repository: "https://github.com/starbudweiser/mSCREENS"
website: "https://starbudweiser.github.io/wshowcase/#mSCREENS"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mSCREENS/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mSCREENS/releases/latest"
freeDownload: true
macos: "14"
arch: apple-silicon
notarized: true
featured: false
added: "2026-12-03"
verified: "2026-12-03"
sources: ["https://github.com/starbudweiser/mSCREENS", "https://github.com/starbudweiser/mSCREENS/blob/main/LICENSE", "https://github.com/starbudweiser/mSCREENS/releases/tag/v1.4.3", "https://github.com/starbudweiser/mSCREENS/blob/main/README.md"]
screenshots: [{"src": "./assets/screenshot.png", "alt": "The mSCREENS Arrangement page in the dark theme, showing a main Studio Display and a rotated 27-inch portrait screen on its right at real scale, with their positions and physical sizes.", "source": "https://github.com/starbudweiser/mSCREENS/blob/openmacapps/docs/screenshot.png", "credit": "mSCREENS authors"}]
assets:
  - path: ./assets/icon.png
    source: https://github.com/starbudweiser/mSCREENS/releases/download/v1.4.3/mSCREENS-1.4.3.zip
    credit: mSCREENS authors
    license: MIT; upstream app icon, trademarks retained
  - path: ./assets/screenshot.png
    source: https://github.com/starbudweiser/mSCREENS/blob/openmacapps/docs/screenshot.png
    credit: mSCREENS authors
    license: MIT (mSCREENS repository)
icon: ./assets/icon.png
---

Open mSCREENS when your Mac has more than one display and the arrangement, brightness or Dock keep misbehaving. You drag the screens to scale on the Arrangement page, pick the main one and press Apply. A change reverts after 15 seconds unless you keep it,.

- Profiles save an arrangement and apply it with one click, or when its screens are connected.
- Picture and sound: brightness, contrast, volume and video input over DDC/CI. Screens that do not answer get a software fallback. The brightness and volume keys act on the screen under the pointer.
- Wide and portrait setups: the pointer crosses at the same physical height, windows snap to zones while you drag with Shift, and Control-Option-Right Arrow sends a window to the other screen. These options stay off until you turn them on.
- Resolution and refresh rate per screen, plus rotation of secondary screens, with the same revert.
- Dock and menu bar: keep the Dock on the main screen, list tooltips left on screen and relaunch the app at fault, and open the menu of icons hidden for lack of room from a list.

On macOS 27, after the active menu bar changes screen, some icons open their menus far from where they are drawn. mSCREENS moves the menu bar briefly to resynchronise them. It cannot close another app's stuck tooltip.

mSCREENS runs as a session service that starts at login and lives in the menu bar, the Dock, both or neither. It pairs with mDESK, which remembers windows and desktop icons; mSCREENS does not. Extra HiDPI modes, virtual screens and switching a screen off are not there yet. The release needs macOS 14 on Apple silicon and is notarized.
