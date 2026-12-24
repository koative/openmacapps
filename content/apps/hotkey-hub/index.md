---
name: "HotKey Hub"
summary: "Menu bar tool that lists macOS shortcuts, binds any key combination to an app and warns about clashes."
category: "Utilities"
tags:
  - keyboard-shortcuts
  - launcher
  - automation
  - menu-bar
repository: "https://github.com/hunters1431/MACKey"
website: "https://github.com/hunters1431/MACKey"
license: "MIT"
licenseUrl: "https://github.com/hunters1431/MACKey/blob/main/LICENSE"
download: "https://github.com/hunters1431/MACKey/releases"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/hunters1431/MACKey"
  - "https://github.com/hunters1431/MACKey/blob/main/LICENSE"
  - "https://github.com/hunters1431/MACKey/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/hunters1431/MACKey/releases/download/v1.2.0/MACKey-1.2.0.dmg"
    credit: "wentao"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Control-1 through Control-0 to launch or focus your first ten Dock apps without setup.

- Lists read-only macOS system shortcuts ranked by frequency alongside your custom bindings.
- Binds any app to a global key combination using Command, Control, Option, or Shift, with drag-to-reorder sorting.
- Flags clashes by name while you record, including conflicts with system Screenshot shortcuts.
- Provides a manual refresh button to update Dock-order bindings after you rearrange apps in the Dock.

HotKey Hub requires macOS 13 or later. HotKey Hub runs on Apple silicon only. There is no Intel build. Control-1 through Control-3 can clash with Spaces desktop switching shortcuts, so rebind them if needed, and global hotkeys require Accessibility permission in System Settings. The menu-bar interface supports five languages, English, German, Japanese, and both Chinese scripts, and can launch at login.

Because the app is not notarized by Apple, Gatekeeper blocks the first launch. Right-click the app and choose Open once, or run `xattr -dr com.apple.quarantine /Applications/MACKey.app` in Terminal. The developer says the app runs entirely locally, with no network use, no tracking, and nothing leaving your Mac. Optional donation links for Ko-fi and PayPal sit in the menu.
