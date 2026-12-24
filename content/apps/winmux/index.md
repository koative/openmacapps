---
name: "WinMux"
summary: "A tiling window manager organized around projects and workspaces, with a sidebar for moving windows between them."
category: "Utilities"
tags:
  - window-management
  - tiling
  - workspaces
  - window-manager
repository: https://github.com/ZimengXiong/WinMux
website: https://winmux.dev
license: "MIT"
licenseUrl: https://github.com/ZimengXiong/WinMux/blob/main/LICENSE.txt
download: https://github.com/ZimengXiong/WinMux/releases
notarized: false
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/ZimengXiong/WinMux
  - https://github.com/ZimengXiong/WinMux/blob/main/LICENSE.txt
  - https://github.com/ZimengXiong/WinMux/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/ZimengXiong/WinMux/main/resources/Assets.xcassets/AppIcon.appiconset/icon.png
    credit: "Zimeng Xiong"
    license: "MIT; upstream project icon, trademarks retained"
---

Drag windows into a left-edge sidebar to organize them into workspaces grouped by project. Switching projects swaps the entire set of workspaces. The sidebar rests as a compact rail that expands on hover, auto-hides, or stays open and reserves width. Tab groups stack windows in one footprint with browser-like tabs.

Empty workspaces cannot exist: once the last window leaves, WinMux destroys that workspace automatically. On multi-monitor setups, displays can view the same project independently, but two monitors cannot attach to the same workspace at once. Release builds are signed with an Apple Development certificate, not notarized. First launch may require right-clicking and choosing Open, and the Homebrew instructions remove quarantine attributes.

New windows tile automatically unless disabled in `~/.config/winmux/winmux.toml`. Shaking a window horizontally by its title bar toggles floating and tiling. That file also controls inner and outer gaps, clock options, sidebar appearance, and single-modifier app-launch bindings. If you already use AeroSpace and have no WinMux config yet, first launch imports your AeroSpace key bindings while leaving the original file untouched.

On macOS 26 and newer, the sidebar uses Liquid Glass by default, with a solid color option for higher contrast. WinMux checks GitHub Releases automatically for signed updates, and you can also check from the menu bar.
