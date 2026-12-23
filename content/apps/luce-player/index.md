---
name: "Luce"
summary: "Plays HDR and Dolby Vision video with the right colors, including MKV files, Blu-ray folders and media servers."
category: "Media"
tags:
  - video-player
  - subtitles
  - streaming
  - media-library
  - network
alternativeTo:
  - infuse
  - quicktime-player
repository: "https://github.com/beyond009/luce-player"
website: "https://luce.d0d0d9.org"
license: "GPL-3.0"
licenseUrl: "https://github.com/beyond009/luce-player/blob/main/LICENSE"
download: "https://github.com/beyond009/luce-player/releases"
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
homebrew: "beyond009/tap/luce"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/beyond009/luce-player"
  - "https://github.com/beyond009/luce-player/blob/main/LICENSE"
  - "https://github.com/beyond009/luce-player/releases/tag/v0.1.12"
  - "https://luce.d0d0d9.org"
  - "https://github.com/beyond009/luce-player/blob/main/docs/comparison.md"
  - "https://github.com/beyond009/luce-player/blob/main/docs/formats.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/beyond009/luce-player/blob/main/App/Luce/Support/Assets.xcassets/AppIcon.appiconset/icon_256x256@2x.png
    credit: Luce contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Open a movie in Luce and macOS itself does the HDR work. The app reads the file with FFmpeg, then hands the picture to the same system pipeline QuickTime Player uses. The difference is what it opens: MKV, TS, AVI and WebM files, Blu-ray folders and `.iso` images as well as MP4.

That matters most for Dolby Vision. Files in Profile 5, common in streaming copies, show a teal cast in players that treat them as ordinary video. Luce plays Profiles 5, 8.1 and 8.4, and converts Profile 7 from UHD discs while playing. HDR10, HDR10+ and HLG work too. You need an HDR display to see the effect.

- Subtitles include styled ASS, SRT and disc bitmaps, with a second track above the first.
- Playback has frame stepping, A-B loops, chapters and Picture in Picture.
- Screenshots keep the subtitles and can be saved as HDR.
- A library gathers local folders, network shares, Jellyfin and Emby.

Infuse is the closest commercial player, with a similar library and correct Dolby Vision. Luce leaves out AI upscaling, sharpening and frame interpolation on purpose, and it has no apps for other devices. Posters and descriptions come from TMDB, so the library contacts that service.

Luce is at an early stage, and its downloads are marked as pre-releases. It needs an Apple silicon Mac with macOS 14 or later. The app is ad-hoc signed and not notarized. Installing by hand means approving it in Privacy & Security, whereas the Homebrew cask removes the quarantine flag for you.
