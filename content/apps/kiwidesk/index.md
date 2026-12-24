---
name: "KiwiDesk"
summary: "Tiling window manager that arranges windows as soon as it starts, with a settings menu and optional Lua scripting."
category: "Utilities"
tags:
  - window-management
  - tiling
  - keyboard-shortcuts
repository: "https://github.com/KiwiCanopy/KiwiDesk"
website: "https://kiwidesk.kiwicanopy.com/"
license: "BUSL-1.1"
sourceAvailability: "source-available"
licenseNotes: "Business Source License 1.1, not an open-source license. You may read, change and run KiwiDesk, including in production at work, but you may not offer, sell, bundle or host it, or a derivative, as a product or service without a commercial license from the licensor. Each version becomes available under the MIT License four years after it is first published; versions before 1.3.0 were always MIT."
licenseUrl: "https://github.com/KiwiCanopy/KiwiDesk/blob/main/LICENSE"
download: "https://github.com/KiwiCanopy/KiwiDesk/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
homebrew: "kiwidesk"
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/KiwiCanopy/KiwiDesk"
  - "https://github.com/KiwiCanopy/KiwiDesk/blob/main/LICENSE"
  - "https://github.com/KiwiCanopy/KiwiDesk/releases"
  - "https://kiwidesk.kiwicanopy.com/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/KiwiCanopy/KiwiDesk/releases/download/v4.1.0/KiwiDesk-4.1.0.dmg
    credit: KiwiDesk contributors
    license: BUSL-1.1; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Grant Accessibility permission, click Start Tiling, and KiwiDesk arranges your open windows immediately without a configuration file. It keeps native macOS Desktops intact and runs without disabling System Integrity Protection. When you want deeper control, you can add Lua scripts, profiles, advanced layouts, per-space rules, a command-line tool, and an event stream.

KiwiHub works as an app switcher. Hold Option and press Tab to switch when you release, or rebind it to Command-Tab in Settings. Press Control-Option-J to keep it open for searching. Use Command-Q to quit an app, Command-H to hide it, or Command-W to close a window. Command-W can close a window on another Desktop without switching to it.

KiwiDesk requires macOS 14 or later on Apple silicon. The Homebrew cask puts the `kiwidesk` CLI on your `PATH`, and a Nix flake is available through Home Manager. Where tiling uses a private Apple API, a public fallback sits beside it. A few features turn themselves off after a macOS update instead of breaking your desktop.

Signed and notarized releases check for updates in-app, while Nix installs update through `home-manager switch`. KiwiDesk uses Business Source License 1.1, which is source-available rather than open source. Use is free at home and work. Offering, selling, bundling, or hosting it or a derivative requires a commercial license, and each version becomes MIT after four years.
