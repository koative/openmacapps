---
name: "ActionHalo"
summary: "Circular pop-up menu that appears after you select text: click an action, or press, drag and release to run it."
category: "Productivity"
tags:
  - radial-menu
  - productivity
  - customization
  - menu-bar
alternativeTo:
  - popclip
repository: "https://github.com/Wooden-Robot/ActionHalo"
website: "https://github.com/Wooden-Robot/ActionHalo"
license: "MIT"
licenseUrl: "https://github.com/Wooden-Robot/ActionHalo/blob/main/LICENSE"
download: "https://github.com/Wooden-Robot/ActionHalo/releases/latest"
macos: "12"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-11-06"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Wooden-Robot/ActionHalo"
  - "https://github.com/Wooden-Robot/ActionHalo/blob/main/LICENSE"
  - "https://github.com/Wooden-Robot/ActionHalo/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Wooden-Robot/ActionHalo/main/Sources/App/Resources/AppIcon.icns"
    credit: "woodenrobot"
    license: "MIT; upstream app icon, trademarks retained"
---

ActionHalo opens a circular menu over selected text. After you select text and release the mouse, the wheel appears: click a slice to run an action, or press again, drag to a slice and release. Built-in actions copy, cut, delete, search, translate, open links and reveal paths in Finder, and plugins can add URL, shell, AppleScript or key-combo actions. It suits people who select text often and want an action wheel instead of the context menu.

It needs macOS 12 or later and runs as a universal build for Apple silicon and Intel. The README says community builds are ad-hoc signed and not notarized, so macOS may block the first launch until you choose Open Anyway. It needs Accessibility permission to read text selections. Updates are signed with the project's own Ed25519 key rather than an Apple Developer ID.
