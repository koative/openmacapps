---
name: "Orbit"
summary: "Shows your running apps in a ring around the pointer while you hold a key, and switches to the one you flick toward."
category: "Utilities"
tags:
  - app-switcher
  - menu-bar
  - radial-menu
  - window-management
  - drag-and-drop
repository: "https://github.com/ycl-2004/Orbit"
website: "https://github.com/ycl-2004/Orbit"
license: "GPL-3.0"
licenseUrl: "https://github.com/ycl-2004/Orbit/blob/main/LICENSE"
download: "https://github.com/ycl-2004/Orbit/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/ycl-2004/Orbit"
  - "https://github.com/ycl-2004/Orbit/blob/main/LICENSE"
  - "https://github.com/ycl-2004/Orbit/releases/tag/v1.8.0"
  - "https://github.com/ycl-2004/Orbit/blob/main/CHANGELOG.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/ycl-2004/Orbit/blob/main/Orbit/Assets.xcassets/AppIcon.appiconset/icon_256x256@2x.png
    credit: Orbit (ycl-2004)
    license: Orbit logo, all rights reserved; not covered by the GPL-3.0 code license
icon: ./assets/icon.png
---

Hold Option and your running apps appear in a ring around the pointer. Move toward one, release the key, and Orbit brings it forward. Escape cancels, and so does letting go with nothing selected.

The spot at 12 o'clock always holds the most likely target: another recent window of the current app, or the previous app if there is none. A setting preselects it, which turns a quick tap into a jump back and forth. Arrow keys work too, and number or letter shortcuts can be switched on.

Window previews are optional. With them on, the left and right arrows choose a particular window of the selected app before you release.

The middle of the ring accepts things you drag:

- An app dropped there quits.
- A file dropped there opens AirDrop.
- A file held there for 0.9 seconds goes to the Trash instead.

Settings cover the trigger key, how long to hold it, the size and look of the cards, and whether they are ordered by recent use or by name. The interface comes in 11 languages.

Orbit needs the Accessibility permission. Previews also need Screen Recording, followed by a restart of the app. It makes no network connections, so new versions have to be downloaded by hand.

The build runs on Apple silicon and Intel with macOS 14 or later. It is ad-hoc signed and not notarized, so approve it in Privacy & Security the first time. An unrelated app switcher by another developer shares the name Orbit.
