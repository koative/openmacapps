---
name: EdgeGuard
summary: Stops windows at the edges of the screen while you drag them, without changing their size.
category: Utilities
tags:
  - window-management
  - menu-bar
  - multi-monitor
repository: https://github.com/shenmingyan/EdgeGuard
website: https://github.com/shenmingyan/EdgeGuard
license: MIT
licenseUrl: https://github.com/shenmingyan/EdgeGuard/blob/main/LICENSE
download: https://github.com/shenmingyan/EdgeGuard/releases/latest
freeDownload: true
macos: '14'
arch: apple-silicon
notarized: false
featured: false
added: '2027-01-02'
verified: '2027-01-02'
sources:
  - https://github.com/shenmingyan/EdgeGuard
  - https://github.com/shenmingyan/EdgeGuard/blob/3cd0edcef00be6a94ba76f2b8c5e2581f3658526/README_EN.md
  - https://github.com/shenmingyan/EdgeGuard/blob/3cd0edcef00be6a94ba76f2b8c5e2581f3658526/SECURITY.md
  - https://github.com/shenmingyan/EdgeGuard/blob/main/LICENSE
  - https://github.com/shenmingyan/EdgeGuard/releases/tag/v1.1.6
assets:
  - path: ./assets/icon.png
    source: https://github.com/shenmingyan/EdgeGuard/blob/3cd0edcef00be6a94ba76f2b8c5e2581f3658526/Assets/AppIcon-1024.png
    credit: shenmingyan
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Drag a window toward the side of the screen, and it stops there instead of sliding half out of view. EdgeGuard guards the left, right and bottom edges, and treats the Dock as part of the bottom one. macOS itself takes care of the top.

Window managers usually snap a window into a half or a quarter of the screen. This app keeps the size you chose and only limits where the window can go. Each display has its own edges. Hold Option while you drag to move a window to another one.

macOS has tiling of its own that can still resize a window at the edge. Turn off the two drag options under Desktop & Dock in System Settings if you don't want that. EdgeGuard leaves those settings to you.

Some apps draw their own title bars, and there the app may not notice a drag. After a very fast drag, a window can jump back slightly once you let go.

It needs permission to control windows. From macOS 27.3 that is System & App Protection Override, which you can limit to the apps you pick. Older versions use Accessibility. The developer says it never goes online, logs no keys and has no analytics.

EdgeGuard needs macOS 14 or later. The download is for Apple silicon and is not notarized, so macOS blocks the first launch.
