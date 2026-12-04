---
name: "HyprMac"
summary: "Tiles windows automatically in a Hyprland-style dwindle layout, with ten workspaces driven from a Hypr key."
category: "Productivity"
tags: ["window-manager", "tiling", "window-management", "keyboard-shortcuts"]
repository: "https://github.com/zacharytgray/HyprMac"
website: "https://hyprmac.app"
license: "MIT"
licenseUrl: "https://github.com/zacharytgray/HyprMac/blob/main/LICENSE"
download: "https://github.com/zacharytgray/HyprMac/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
homebrew: "hyprmac"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/zacharytgray/HyprMac"
  - "https://github.com/zacharytgray/HyprMac/blob/main/LICENSE"
  - "https://github.com/zacharytgray/HyprMac/releases/tag/v0.29.1"
  - "https://hyprmac.app"
  - "https://formulae.brew.sh/cask/hyprmac"
assets:
  - path: ./assets/icon.png
    source: https://github.com/zacharytgray/HyprMac/releases/download/v0.29.1/HyprMac.dmg
    credit: HyprMac contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

HyprMac arranges your windows into tiles as they open, splitting the focused window in two each time, the dwindle layout known from the Hyprland window manager on Linux. You drive it by holding a Hypr key, Caps Lock out of the box, and tapping a second key.

Hypr with an arrow moves focus between windows, and adding Shift swaps them. Hypr with a number jumps to one of ten workspaces. Hypr and J flips a split, Hypr and F fills the display, Hypr and T floats a window above the tiles, and Hypr and K lists every shortcut. More than 60 shortcuts come preset and all of them can be remapped.

- A scratchpad on Hypr and S keeps a music player or notes on a floating layer.
- Apps can be pinned to the same workspace every time they open, or kept out of tiling.
- Saved layouts come back when the same set of displays is plugged in again.
- Settings live in a window and are also stored as plain JSON.

macOS has no public API for virtual desktops, so HyprMac keeps its own ten workspaces and hides the windows of the others when you switch. It does not use native full screen, which opens a separate Space. System Integrity Protection stays on. The only permission it needs is Accessibility.

HyprMac needs macOS 13 or later and comes as a Universal build for Apple silicon and Intel, signed and notarized, with updates through Sparkle.
