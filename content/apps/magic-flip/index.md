---
name: "Magic Flip"
summary: "Flips an external Apple Magic Trackpad's touch orientation 180 degrees so you can use it upside down."
category: "Utilities"
tags:
  - trackpad
  - input
  - menu-bar
  - hardware
repository: "https://github.com/svekl/magic-flip"
website: "https://github.com/svekl/magic-flip"
license: "MIT"
licenseUrl: "https://github.com/svekl/magic-flip/blob/main/LICENSE"
download: "https://github.com/svekl/magic-flip/releases"
macos: "26"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/svekl/magic-flip"
  - "https://github.com/svekl/magic-flip/blob/main/LICENSE"
  - "https://github.com/svekl/magic-flip/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/svekl/magic-flip/main/MagicFlip/Assets.xcassets/AppIcon.appiconset/Icon-iOS-Dark-1024x1024@1x.png"
    credit: "Sergey Svekolnikov"
    license: "MIT; upstream app icon, trademarks retained"
---

When you turn an external Apple Magic Trackpad upside down, Magic Flip rotates its touch surface 180 degrees so cursor movement, scrolling, and gestures follow the flipped layout. It leaves your built-in trackpad and mice unchanged by filtering for Apple vendor IDs, names containing Trackpad, and non-built-in devices. It detects hot-plugging over USB or Bluetooth, runs from the menu bar, offers Launch at Login, and restores normal orientation when you toggle inversion off or quit.

You need macOS 26 (Tahoe) or later and any generation of Apple Magic Trackpad. It does not need Accessibility or Input Monitoring permissions. Because it loads Apple's private `MultitouchSupport.framework`, future macOS updates could break it. Using that framework and `IOHIDManager` requires disabling the sandbox, keeping it off the Mac App Store.

The app and DMG are not signed or notarized, so Gatekeeper blocks the first launch. Right-click the app in Applications and choose Open, use Open Anyway under System Settings > Privacy & Security, or remove the quarantine attribute with `xattr -d com.apple.quarantine /Applications/MagicFlip.app`. If you build from source, use Xcode 26 or later.
