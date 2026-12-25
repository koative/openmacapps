---
name: "Zen Browser"
summary: "A Firefox-based browser organized around vertical tabs and workspaces."
category: "Internet"
tags: ["browser", "vertical-tabs", "workspaces"]
alternativeTo:
  - google-chrome
  - arc
  - opera
  - vivaldi
  - safari
repository: "https://github.com/zen-browser/desktop"
website: "https://zen-browser.app"
license: "MPL-2.0"
licenseUrl: "https://github.com/zen-browser/desktop/blob/dev/LICENSE"
download: "https://zen-browser.app/download"
arch: both
freeDownload: true
homebrew: "zen"
bundles: ['Zen']
featured: false
added: "2026-10-17"
verified: "2026-11-08"
sources: ["https://github.com/zen-browser/desktop", "https://github.com/zen-browser/desktop/blob/dev/LICENSE", "https://zen-browser.app/download", "https://zen-browser.app", "https://raw.githubusercontent.com/zen-browser/desktop/dev/README.md", "https://github.com/zen-browser/desktop/releases/tag/1.24.1b", "https://docs.zen-browser.app/faq", "https://arc.net", "https://arc.net/faq"]
assets: [{"path": "./assets/icon.png", "source": "https://github.com/zen-browser/desktop/blob/dev/configs/branding/release/logo-mac.png", "credit": "Zen Browser contributors", "license": "MPL-2.0; project trademarks retained"}]
icon: "./assets/icon.png"
---

Zen keeps your tabs in a vertical sidebar and groups them into workspaces, so a work project and personal browsing stay in separate sets you switch between. Underneath runs Firefox: release 1.24.1b is built on Firefox 159.0.1.

- Workspaces hold separate collections of tabs.
- Compact Mode hides the tab bar until you need it.
- Glance switches quickly among the tabs you use most.
- Split View shows two tabs side by side. Select several tabs, right-click one and choose Split.

There is no horizontal tab strip. The project's FAQ calls the vertical layout a core design choice and has no plans to change it.

DRM-protected streaming does not play on macOS. Zen has no Widevine license yet, which rules out Netflix, Spotify, Disney+ and Apple Music in the browser. For looks, Zen Mods offers community themes and tweaks, and live CSS editing lets you change the interface yourself.

The macOS download is one universal disk image for Apple silicon and Intel. Release builds use a stable Firefox version, while the Twilight channel carries pre-release builds with experimental features. The download page still labels Zen as beta.

Arc also puts tabs in a sidebar organised into spaces, but it is built on Chromium, and The Browser Company shuts it down on 22 December 2026. Zen stays on Firefox's engine and is licensed under the MPL 2.0.
