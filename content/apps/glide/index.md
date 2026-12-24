---
name: "Glide"
summary: "A keyboard-driven tiling window manager inspired by i3 and Sway that works alongside macOS Spaces."
category: "Productivity"
tags:
  - window-management
  - tiling
  - window-manager
  - keyboard-shortcuts
repository: https://github.com/tmandry/glide
website: https://glidewm.org
license: "Apache-2.0 OR MIT"
licenseUrl: https://github.com/tmandry/glide/blob/main/LICENSE-APACHE
download: https://github.com/tmandry/glide/releases/latest
arch: both
homebrew: "glide"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/tmandry/glide
  - https://github.com/tmandry/glide/blob/main/LICENSE-APACHE
  - https://github.com/tmandry/glide/blob/main/LICENSE-MIT
  - https://github.com/tmandry/glide/releases
  - https://glidewm.org
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/tmandry/glide/main/assets/app_icon-128x128@2x.png
    credit: "Glide contributors"
    license: "Apache-2.0 OR MIT; upstream project asset, trademarks retained"
---

Press Option+Z in any Space to tile its open windows, then press it again to stop. Glide works alongside Mission Control, so you can adopt tiling one Space at a time.

Edit settings and key bindings in `~/.config/glide/glide.toml` or `~/.glide.toml`, then run `glide config update` (or add `--watch`) to reload. The CLI also installs Glide as a login service; Option+Shift+E exits the app.

- Bind hotkeys to left or right modifiers only (like `AltLeft + H`), leaving the opposite key free for accented letters.
- Enable focus-follows-mouse and mouse-follows-focus to pair keyboard control with trackpad navigation and interactive resizing.
- Check the menu bar badge when macOS Secure Input pauses shortcuts; an alert names the likely culprit.
- Try experimental group bars with titles, icons, clickable tabs, drag reordering, and Liquid Glass (or translucent blur before macOS 26).

Glide needs Accessibility permission and requires "Displays have separate Spaces" to stay on for multi-monitor setups; changing it requires logging out and back in. Saved layouts restore only within the same login session and clear on logout or restart. Both Apple silicon and Intel builds ship on GitHub, and building from source needs Rust and Xcode command line tools.
