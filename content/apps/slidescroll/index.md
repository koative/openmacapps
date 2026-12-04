---
name: "SlideScroll"
summary: "Lays windows out as columns on an endless horizontal strip that you scroll with a trackpad swipe or shortcut."
category: "Productivity"
tags:
  - window-manager
  - window-management
  - tiling
  - keyboard
  - workspaces
repository: "https://github.com/majnioui/SlideScroll"
website: "https://slidescroll.majnioui.me"
license: "MIT"
licenseUrl: "https://github.com/majnioui/SlideScroll/blob/main/LICENSE"
download: "https://github.com/majnioui/SlideScroll/releases/latest"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/majnioui/SlideScroll"
  - "https://github.com/majnioui/SlideScroll/blob/main/LICENSE"
  - "https://github.com/majnioui/SlideScroll/releases/tag/v0.3.4"
assets:
  - path: ./assets/icon.png
    source: https://github.com/majnioui/SlideScroll/blob/main/assets/AppIcon.icns
    credit: SlideScroll contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

SlideScroll arranges your windows as columns on a strip that runs past the edges of the screen. Open a new window and it slides in beside the current one at its own width, so nothing else shrinks. Swipe with four fingers or press a shortcut to scroll the strip.

The model comes from scrolling window managers on Linux such as niri and PaperWM. Tiling managers like yabai or AeroSpace keep every window on screen and divide the space. SlideScroll keeps each window's width and lets the strip grow instead.

- Column widths cycle through a quarter, a third, a half, two thirds and three quarters of the screen, and any column can go full width and back.
- Several windows can share one column as a stack, or as tabs with a clickable tab bar.
- Pinned columns stay at the left or right edge while the rest scrolls past.
- Each display has its own strip, and per-app rules set the width new windows open at.
- Every action has a `slidescroll://` URL and a command-line name for Raycast, Alfred, Shortcuts and scripts.

Undo puts back the last layout change. If you quit, pause or crash it, every window returns on screen.

It needs the Accessibility permission, macOS 13 or later and a Mac with Apple silicon. Swipes need a trackpad, but everything else works from the keyboard. The disk image is not notarized, so you approve the first launch with Open Anyway in Privacy & Security.
