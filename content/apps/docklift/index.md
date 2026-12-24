---
name: "DockLift"
summary: "Menu bar utility that brings an app's windows to the display you are on when you click its Dock icon."
category: "Utilities"
tags:
  - window-management
  - dock
  - accessibility
repository: "https://github.com/jaywcjlove/dock-lift"
website: "https://wangchujiang.com/dock-lift/"
license: "MIT"
licenseUrl: "https://github.com/jaywcjlove/dock-lift/blob/main/LICENSE"
download: "https://github.com/jaywcjlove/dock-lift/releases/latest"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/jaywcjlove/dock-lift"
  - "https://github.com/jaywcjlove/dock-lift/blob/main/LICENSE"
  - "https://github.com/jaywcjlove/dock-lift/releases"
  - "https://wangchujiang.com/dock-lift/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/jaywcjlove/dock-lift/releases/download/v1.3.0/DockLift_v1.3.0.zip
    credit: DockLift contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

When you work across multiple displays, clicking a Dock icon often leaves the app's window on the other screen. DockLift moves that app's recent window to the display where you clicked and brings it to the front.

- Move an app's recent window to the screen where you clicked its Dock icon.
- Hold Shift while clicking to pull that app's windows from other displays onto the current screen.
- Restore minimized windows when bringing an open app to your active display.
- Toggle DockLift on or off from the menu bar.
- Exclude apps you do not want moved.

DockLift needs Accessibility permission to move windows, which macOS prompts for when you first open the app. Keep DockLift enabled in the menu bar for Dock clicks to lift windows. You can install it through Homebrew (`brew install --cask jaywcjlove/tap/dock-lift`) or download the release zip.
