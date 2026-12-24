---
name: "AnyPiP"
summary: "Turns the frontmost app window into an always-on-top picture-in-picture window from the menu bar or a global shortcut."
category: "Utilities"
tags:
  - picture-in-picture
  - window-management
  - menu-bar
repository: "https://github.com/hreinssondev/AnyPiP"
website: "https://github.com/hreinssondev/AnyPiP"
license: "MIT"
licenseUrl: "https://github.com/hreinssondev/AnyPiP/blob/main/LICENSE"
download: "https://github.com/hreinssondev/AnyPiP/releases/latest"
macos: "26.4"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/hreinssondev/AnyPiP"
  - "https://github.com/hreinssondev/AnyPiP/blob/main/LICENSE"
  - "https://github.com/hreinssondev/AnyPiP/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/hreinssondev/AnyPiP/main/AppsPIP/Assets.xcassets/AppIcon.appiconset/AppIcon1024.png"
    credit: "AnyPiP contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Press a global shortcut to keep the active window floating above your other work. AnyPiP shows a live picture-in-picture copy of the frontmost window and hides the original while the copy stays visible.

Glancing brings forward only the window you turned into picture-in-picture, leaving the source app's other windows where they are. Screen capture pauses during a glance to reduce CPU use. When you return to picture-in-picture, focus goes back to the app you used before.

- Start or stop picture-in-picture from the menu bar or a shortcut you configure.
- Glance into the source window and return with a second configurable shortcut.
- Set selected apps to enter picture-in-picture automatically when they lose focus.
- Hover over the floating copy to switch temporarily to the source app.

AnyPiP requires macOS 26.4 or later. At first startup, grant Screen Recording permission for ScreenCaptureKit and Accessibility permission to move, restore, and focus source windows.
