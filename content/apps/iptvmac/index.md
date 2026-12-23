---
name: "IPTVMac"
summary: "Native Mac player for Xtream Codes and M3U IPTV playlists, with search, subtitles, Picture in Picture and catch-up."
category: "Media"
tags:
  - video-player
  - streaming
  - video
  - native
alternativeTo:
  - tivimate
repository: "https://github.com/Goelir/IPTVMac"
website: "https://goelir.github.io/IPTVMac/"
license: "GPL-3.0"
licenseUrl: "https://github.com/Goelir/IPTVMac/blob/main/LICENSE"
download: "https://github.com/Goelir/IPTVMac/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-11-06"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Goelir/IPTVMac"
  - "https://github.com/Goelir/IPTVMac/blob/main/LICENSE"
  - "https://github.com/Goelir/IPTVMac/releases"
  - "https://goelir.github.io/IPTVMac/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Goelir/IPTVMac/main/ios/Resources/Assets.xcassets/AppIcon.appiconset/AppIcon-1024.png"
    credit: "Goelir"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

IPTVMac plays live channels from IPTV providers that use Xtream Codes logins or M3U playlists. It has instant search across channels, a built-in player with subtitles and Picture in Picture, catch-up, and downloads for offline viewing. The app includes no channels of its own: you add your provider or a playlist. TiviMate does this job on Android TV, and IPTVMac does it in a Mac window. It suits people who already have an IPTV service and want a native Mac player.

It needs an Apple silicon Mac (M1 or later) and macOS 14 or later; Intel Macs are not supported. The README says versions from 0.9.1 are signed with Developer ID and notarized, so the DMG opens with a double-click; older versions are not notarized and need Open Anyway in System Settings. There are no accounts or analytics, and the app talks only to the servers you add and to GitHub for updates. Many providers allow one connection per account, and downloads run one at a time.
