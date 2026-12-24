---
name: "SidebarFavorites"
summary: "Gives folders in Finder's sidebar their own icons, from SF Symbols or SVG files you import."
category: "Utilities"
tags:
  - finder
  - icons
  - customization
repository: "https://github.com/ivg-design/SidebarFavorites"
website: "https://forge.mograph.life/apps/sidebarfavorites/"
license: "MIT"
licenseUrl: "https://github.com/ivg-design/SidebarFavorites/blob/main/LICENSE"
download: "https://github.com/ivg-design/SidebarFavorites/releases/latest"
macos: "13"
arch: both
notarized: true
homebrew: "sidebarfavorites-manager"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/ivg-design/SidebarFavorites"
  - "https://github.com/ivg-design/SidebarFavorites/blob/main/LICENSE"
  - "https://github.com/ivg-design/SidebarFavorites/releases/latest"
  - "https://forge.mograph.life/apps/sidebarfavorites/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/ivg-design/SidebarFavorites/releases/download/v1.3.0/SidebarFavorites-1.3.0.dmg"
    credit: "Ilya Gusinski"
    license: "MIT; upstream app icon, trademarks retained"
---

Pick any folder and assign an SF Symbol or custom SVG to replace its plain grey icon in Finder's sidebar. Once saved, the icons stay after you quit the app, restart Finder, or reboot your Mac.

You can browse SF Symbols or import an SVG, which SidebarFavorites flattens to a monochrome silhouette with a live preview and a 50 to 150 percent size slider. No Xcode installation is needed to compile custom symbols.

- Works with local folders, iCloud Drive, CloudStorage folders like Google Drive, Dropbox, and OneDrive, plus mounted disks and network shares.
- Lets you group entries with blank spacers backed by a tiny ad-hoc signed helper that quits immediately when clicked.
- Offers an opt-in Both icons mode for folders with custom Get Info icons, adding one Finder Sync helper per favorite at about 6 MB each.
- Installs no background process for normal favorites and leaves Finder's own sidebar rows intact unless you change them.

SidebarFavorites requires macOS 13 or later on Apple silicon and Intel, and releases are signed and notarized. Finder always displays sidebar icons as monochrome silhouettes, and synthesized rows such as AirDrop and Network cannot take custom icons. On launch, the app makes one request to GitHub to check for newer releases, with no background checks or automatic downloads.
