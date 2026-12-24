---
name: "TouchGrassBar"
summary: "Tracks Codex and Claude usage limits and local token activity, with an optional public leaderboard."
category: "Developer tools"
tags:
  - menu-bar
  - usage-tracking
  - coding-agents
  - monitoring
repository: "https://github.com/FabienGreard/TouchGrassBar"
website: "https://touchgrassbar.com/"
license: "MIT"
licenseUrl: "https://github.com/FabienGreard/TouchGrassBar/blob/main/LICENSE"
download: "https://github.com/FabienGreard/TouchGrassBar/releases"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/FabienGreard/TouchGrassBar"
  - "https://github.com/FabienGreard/TouchGrassBar/blob/main/LICENSE"
  - "https://github.com/FabienGreard/TouchGrassBar/releases"
  - "https://touchgrassbar.com/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/FabienGreard/TouchGrassBar/main/apps/desktop/src-tauri/icons/icon.icns"
    credit: "Fabien Greard"
    license: "MIT; upstream app icon, trademarks retained"
---

Check how close you are to hitting your Codex or Claude limits without leaving the Mac menu bar. TouchGrassBar tracks those limits alongside your local token usage, with an optional Doomerboard leaderboard for comparing scores. It frames itself as a playful consumer app rather than a monitoring or productivity tool.

- Tracks Codex and Claude usage limits and token usage from a menu bar icon.
- Estimates API costs for Claude Opus 5.6 and Sonnet 5.6, covering saved usage from December 21 onward.
- Links multiple computers to one Doomerboard score using a TouchGrass ID and a pairing code that expires after five minutes.
- Disconnects lost computers from Profile settings and issues a replacement Recovery Key after removal.
- Includes a preview Linux build for x86-64 NixOS with KDE Plasma 6 on Wayland.

The macOS release requires Apple silicon and macOS 15 or later. Release assets ship only for Apple silicon, with Developer ID signing, notarization, and stapling verified alongside Gatekeeper and the Tauri updater signature.

If you sync a profile across devices, save your TouchGrass ID and Recovery Key in a password manager before pairing another computer. On Linux, secrets live in a Secret Service wallet such as KWallet or GNOME Keyring, and Nix handles updates instead of the built-in updater.
