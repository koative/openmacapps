---
name: Thaw
summary: "Tucks menu bar items you rarely use into a hidden section and finds any item, hidden or shown, from the keyboard."
category: Utilities
tags:
  - menu-bar
  - organization
  - profiles
alternativeTo:
  - bartender
repository: https://github.com/thaw-app/Thaw
website: https://www.getthaw.app
license: GPL-3.0
licenseUrl: https://github.com/thaw-app/Thaw/blob/development/LICENSE
download: https://github.com/thaw-app/Thaw/releases
arch: both
notarized: true
freeDownload: true
homebrew: "thaw"
featured: false
added: 2026-10-17
verified: "2026-11-08"
sources:
  - https://github.com/thaw-app/Thaw
  - https://github.com/thaw-app/Thaw/blob/development/LICENSE
  - https://raw.githubusercontent.com/thaw-app/Thaw/development/README.md
  - https://github.com/thaw-app/Thaw/releases
  - https://github.com/thaw-app/Thaw/releases/tag/2.1.0
  - https://www.getthaw.app
  - https://www.getthaw.app/faq
  - https://www.macbartender.com/
icon: ./assets/icon.png
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Thaw showing its Layout settings, with menu bar icons sorted into Visible, Hidden and Always-Hidden rows."
    source: "https://github.com/thaw-app/Thaw/blob/b4613f864e6232e746aca4718a8ff40536dcf3d4/docs/images/readme-hero-light.jpeg"
    credit: "Thaw contributors"
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/thaw-app/brand-assets/main/icons/app-new.png
    credit: Thaw project
    license: "Proprietary brand asset of the Thaw project (brand-assets README: do not reuse or redistribute without permission); not covered by the GPL-3.0 code license; used unmodified (resized only) only to identify the app in a non-commercial directory"
  - path: ./assets/screenshot.webp
    source: "https://github.com/thaw-app/Thaw/blob/b4613f864e6232e746aca4718a8ff40536dcf3d4/docs/images/readme-hero-light.jpeg"
    credit: "Thaw contributors"
    license: "GPL-3.0 (repository license); upstream README screenshot, trademarks retained"
---

Thaw splits your menu bar into a visible section and a hidden one. You keep the items you check often in view, and the rest wait until you click an empty part of the bar, hover, scroll or press a shortcut. A keyboard search finds any item, hidden ones included, and opens it.

- Groups move and hide several items together, and a group can sit in the bar as a folder with its own icon.
- Profiles save a whole layout. You can switch them by hand or have Thaw switch when you change display, Space or Focus.
- Zen Mode hides every section with one shortcut and can turn on by itself while you share your screen.
- A layout editor shows every item in one window, and you can arrange them from the keyboard.

On a MacBook with a notch, the Thaw Bar puts the items the notch would cover in a separate bar just under the menu bar. Each action has a `thaw://` URL, which lets Shortcuts, Raycast or a shell script drive it.

Thaw needs the Accessibility permission to move items at all. Screen Recording is optional and adds live previews and a wallpaper tint. The developer says Thaw has no analytics and goes online only for updates and their release notes, both of which you can turn off.

Which version you get depends on your Mac. The current 2.1.0 release on GitHub is a Universal app for macOS 26, notarized by Apple. Thaw 1 covers macOS 14, and betas cover macOS 15 and 27.

Bartender also hides and searches menu bar items, and it is sold after a trial. Thaw is free under GPL-3.0 and asks for no account.
