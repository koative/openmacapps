---
name: "AnyDrag"
summary: "Moves any window when you hold a modifier key and drag inside it, with resizing, tiling, and optional shortcuts."
category: "Utilities"
tags:
  - window-management
  - mouse
  - drag-and-drop
repository: "https://github.com/XueshiQiao/AnyDrag"
website: "https://xueshi.dev/anydrag"
license: "GPL-3.0"
licenseUrl: "https://github.com/XueshiQiao/AnyDrag/blob/main/LICENSE"
download: "https://github.com/XueshiQiao/AnyDrag/releases"
macos: "13"
notarized: true
homebrew: "anydrag"
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/XueshiQiao/AnyDrag"
  - "https://github.com/XueshiQiao/AnyDrag/blob/main/LICENSE"
  - "https://github.com/XueshiQiao/AnyDrag/releases"
  - "https://xueshi.dev/anydrag"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/XueshiQiao/AnyDrag/main/AnyDrag/Assets.xcassets/AppIcon.appiconset/icon_1024x1024.png"
    credit: "Xueshi Qiao"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Hold Option and drag anywhere inside a window to move it without reaching for the title bar. Double-clicking with the modifier maximizes the window; doing it again restores its original size. AnyDrag rewrites mouse coordinates into the title-bar region so the window server handles the drag directly, avoiding Accessibility API lag.

- Right-clicking with the modifier opens a tiling panel for halves, quarters, full screen, side-by-side layouts, and another display.
- Right-dragging with the modifier resizes from the nearest corner, with options for left-drag or bottom-right resizing.
- Set the middle-click action to Tile by direction to snap windows across displays laid out as arranged, with a restore button beside full screen.
- Optional three-finger drag moves windows without a modifier, though dragging on a window replaces text selection.
- Off-by-default keyboard shortcuts tile the focused window with Rectangle, Magnet, or Spectacle layouts and custom bindings.

You can pick Option, Command, Control, Shift, fn, a combo, or Hyper via HyperCapslock, exclude apps, and tune title-bar offsets per app. With macOS three-finger drag turned on, windows show a one-frame snap flicker when a drag ends.

AnyDrag requires macOS 13 or later and Accessibility permission on first launch. It is signed with a Developer ID certificate and notarized by Apple. Sparkle handles auto-updates. You can turn off optional anonymous usage statistics, which the developer says omit app names and window contents, with one toggle.
