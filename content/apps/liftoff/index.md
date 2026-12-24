---
name: "Liftoff"
summary: "A Launchpad-style grid of apps for macOS 26, with live window previews, folders and search."
category: "Utilities"
tags:
  - launcher
  - window-management
  - previews
  - search
alternativeTo:
  - launchpad
repository: "https://github.com/firstfu/Liftoff"
website: "https://firstfu.github.io/Liftoff/"
license: "GPL-3.0"
licenseUrl: "https://github.com/firstfu/Liftoff/blob/main/LICENSE"
download: "https://github.com/firstfu/Liftoff/releases"
macos: "26"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/firstfu/Liftoff"
  - "https://github.com/firstfu/Liftoff/blob/main/LICENSE"
  - "https://github.com/firstfu/Liftoff/releases"
  - "https://firstfu.github.io/Liftoff/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/firstfu/Liftoff/releases/download/v1.4.2/Liftoff.zip"
    credit: "firstfu"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Press Control-Command-L on macOS 26 to open your apps in a full-screen grid or compact window. Liftoff restores Launchpad pages, folders, and drag-to-rearrange layout after macOS 26 replaced it with the Apps list, adding live window previews. Other triggers include a pinch gesture, a hot corner, the Dock icon, or `open liftoff://toggle`.

- Hover a running app or press Space for live thumbnails of its windows, including minimized ones, and click one to switch.
- Search matches app names, initials, pinyin while you type, and open window titles.
- Smart Organize sorts apps into folders from a built-in table without AI or network calls, previewing changes first.
- Drag apps straight to the Dock, import an old Launchpad layout, or uninstall apps with leftovers.
- Adjust wallpapers, colors, and icon sizes, use multiple displays, or hide both Dock and menu bar icons.

Liftoff needs macOS 26 or later on Apple silicon or Intel. It is not notarized by Apple, so click Open Anyway in System Settings under Privacy & Security after each new version. Screen Recording is needed only for window thumbnails. Accessibility is optional for minimized windows, exact switching, and blocking four-finger desktop swipes. Window previews and pinch gestures rely on undocumented macOS interfaces that disable themselves if missing.

Window captures stay local, and the developer says no data is collected. Liftoff checks GitHub Pages weekly for updates while running; set Automatic updates to Off to prevent going online unless you click Check for Updates.
