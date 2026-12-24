---
name: "Fuwa"
summary: "Keeps a pinned window or a reference view of part of the screen on top of other apps."
category: "Utilities"
tags:
  - window-management
  - always-on-top
  - picture-in-picture
repository: "https://github.com/yuxino/Fuwa"
website: "https://fuwa.yuxino.cn"
license: "MIT"
licenseUrl: "https://github.com/yuxino/Fuwa/blob/main/LICENSE"
download: "https://github.com/yuxino/Fuwa/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/yuxino/Fuwa"
  - "https://github.com/yuxino/Fuwa/blob/main/LICENSE"
  - "https://github.com/yuxino/Fuwa/releases"
  - "https://fuwa.yuxino.cn"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/yuxino/Fuwa/releases/download/v1.3.0/Fuwa-1.3.0.dmg"
    credit: "yuxino and Fuwa contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Option-Command-P to pin the frontmost window above other apps while you keep working underneath. You can also pick a window from the menu bar by searching its app name or title. A pinned window follows the original and lets clicks pass through by default. From the pin list, turn it into an independent reference window, crop it, and place it beside another window. Lock a reference window to click through it; unlock it to drag, resize, or double-click back to the source.

Press Shift-Command-R to drag a screen region, or press Command-A during selection to pick the full display under the pointer. Option-Shift-Command-P hides or shows all pins while preserving paused states, and you can rebind all three shortcuts in Settings. Pausing a pin leaves the source app running, and Fuwa supports up to eight pinned windows and regions combined, including pending requests. Other windows moved into a pinned region may appear inside it, and protected video may not show.

Fuwa runs on macOS 14 or later on Apple silicon and Intel. It asks for Screen Recording permission and does not need Accessibility permission. The developer says window images are processed only on the Mac. The release uses a local certificate instead of an Apple Developer ID and is not notarized. If macOS blocks the first launch, verify the download source and SHA-256 checksum first. Updates are available from Settings.
