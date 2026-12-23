---
name: "BetterTabMac"
summary: "Switches between all open windows and recent browser tabs with Option+Tab, across every desktop."
category: "Utilities"
tags:
  - app-switcher
  - window-management
  - menu-bar
  - browser-tabs
repository: "https://github.com/manuelkuhlin/bettertabmac"
website: "https://github.com/manuelkuhlin/bettertabmac"
license: "MIT"
licenseUrl: "https://github.com/manuelkuhlin/bettertabmac/blob/main/LICENSE"
download: "https://github.com/manuelkuhlin/bettertabmac/releases/latest"
freeDownload: true
macos: "14"
arch: both
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/manuelkuhlin/bettertabmac"
  - "https://github.com/manuelkuhlin/bettertabmac/blob/main/LICENSE"
  - "https://github.com/manuelkuhlin/bettertabmac/releases/tag/v2.0"
assets:
  - path: ./assets/icon.png
    source: https://github.com/manuelkuhlin/bettertabmac/blob/main/Resources/AppIcon.icns
    credit: BetterTabMac contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

BetterTabMac shows a list of windows when you hold Option and press Tab, in the manner of Alt+Tab on Windows. The switcher in macOS jumps between apps. This one lists each window, including those on other desktops, in fullscreen or minimized.

Recently used browser tabs join the list as entries of their own. Safari, Chrome, Edge, Firefox, Arc, Brave, Vivaldi and Opera are recognised. Five tabs appear by default, and the number can be set anywhere from none to 20.

- A quick press returns to the last window or tab.
- Shift+Tab and the arrow keys move through the list, and Esc cancels.
- The shortcut can be changed. If you choose Command+Tab, the system switcher is disabled while the app runs.

The list shows icons and titles. There are no window previews and no search field, which keeps it quick to read but makes several windows with the same title hard to tell apart.

Accessibility permission is needed to bring a window to the front. The shortcut is registered with macOS, so the app does not watch what you type. Windows on other desktops are found through private system functions, which a future macOS could change.

Version 2.0 is a universal build for Apple silicon and Intel with macOS 14 or later. It is ad-hoc signed and not notarized, so the first launch must be approved. Each new version counts as a different app for macOS, and you have to remove and grant the Accessibility permission again after an update. It starts at login by default. English and German are available.
