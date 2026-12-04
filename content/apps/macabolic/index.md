---
name: "Macabolic"
summary: "Downloads video and audio from YouTube and other sites through yt-dlp, with playlists, SponsorBlock and a menu bar list."
category: "Media"
tags:
  - yt-dlp
  - youtube
  - downloader
  - video
  - menu-bar
alternativeTo: ["4k-video-downloader"]
repository: "https://github.com/alinuxpengui/Macabolic"
website: "https://alinuxpengui.github.io/Macabolic/"
license: "GPL-3.0"
licenseUrl: "https://github.com/alinuxpengui/Macabolic/blob/main/LICENSE"
download: "https://github.com/alinuxpengui/Macabolic/releases/latest"
macos: "12"
arch: both
notarized: false
freeDownload: true
homebrew: "alinuxpengui/macabolic/macabolic"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/alinuxpengui/Macabolic"
  - "https://github.com/alinuxpengui/Macabolic/blob/main/LICENSE"
  - "https://github.com/alinuxpengui/Macabolic/releases/tag/v3.1.0"
  - "https://github.com/alinuxpengui/homebrew-macabolic/blob/main/Casks/macabolic.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/alinuxpengui/Macabolic/blob/main/Macabolic/Resources/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: Macabolic contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Macabolic puts a Mac window on yt-dlp, the command-line downloader. Paste a link from YouTube, Vimeo, X or any other site yt-dlp supports, pick a format and a quality up to 4K, and the file is saved to the folder you set in Preferences. Video comes out as MP4 or WebM, and audio as MP3, Opus, FLAC or WAV.

- Whole playlists download in one go, and several downloads run at the same time.
- Subtitles, metadata and thumbnails can be embedded in the file.
- SponsorBlock cuts sponsor segments and intros out of videos.
- A menu bar list and notifications show when downloads finish.
- Chrome and Firefox extensions add a Download with Macabolic item to the right-click menu; you load them by hand as unpacked extensions.

Macabolic keeps its copy of yt-dlp up to date by itself, which matters because sites change often. Like 4K Video Downloader Plus, it saves videos, playlists and audio; the difference is that every site and format comes from the open yt-dlp project rather than a closed engine. What you download, and whether you may, is up to you; the app shows a legal notice on first launch.

The interface is in English and Turkish. Macabolic needs macOS 12 or later and is a universal build for Apple silicon and Intel. Version 3.1.0, from February 2026, is not notarized, so the first launch needs Open Anyway in System Settings → Privacy & Security. A Homebrew tap installs it too.
