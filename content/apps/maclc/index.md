---
name: "MacLC"
summary: "Plays nearly any video with HDR, SDR-to-HDR, GPU upscaling and motion smoothing, and keeps a library of your videos and music."
category: "Media"
tags:
  - video-player
  - video
  - music-player
  - bittorrent
  - youtube
  - subtitles
alternativeTo:
  - infuse
  - potplayer
  - quicktime-player
repository: "https://github.com/OZBM/MacLC"
website: "https://www.hazenstudio.com/maclc/"
license: "GPL-2.0-or-later"
licenseUrl: "https://github.com/OZBM/MacLC/blob/main/COPYING"
download: "https://github.com/OZBM/MacLC/releases/latest"
macos: "27.2"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/OZBM/MacLC"
  - "https://github.com/OZBM/MacLC/blob/main/COPYING"
  - "https://github.com/OZBM/MacLC/releases/tag/2.0"
  - "https://www.hazenstudio.com/maclc/"
  - "https://firecore.com/infuse"
assets:
  - path: ./assets/icon.png
    source: https://github.com/OZBM/MacLC/blob/main/.github/readme/src/icon.png
    credit: MacLC contributors
    license: GPL-2.0-or-later; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

MacLC opens MKV, MP4, AVI, WebM, AV1, HEVC and the other formats VLC handles, because it is built on VLC 4's playback engine. The interface, the Metal video output and the picture processing are its own. Dolby Vision, HDR10+, HDR10 and HLG keep their highlights on HDR screens, and an SDR to HDR mode brightens the highlights of ordinary videos while leaving faces and shadows close to the original.

For small videos on large screens there are nine GPU upscalers, among them MetalFX, AMD FSR, NVIDIA NIS and Anime4K. Frame interpolation can raise motion to the display's refresh rate, up to 120 Hz on ProMotion screens. Voice Boost lifts dialogue over music, and a 10-band equalizer sits next to modes for night viewing and small speakers.

Point it at your folders and it builds a library of videos, shows and music, with episodes grouped into seasons. That is the job Infuse is known for, and MacLC adds torrents that play while they download, YouTube through yt-dlp and catalogs from third-party add-ons. It ships no content of its own. AirPlay and Chromecast output is in beta.

MacLC needs macOS 27.2 or later and runs only on Apple silicon. Version 2.0 is ad-hoc signed and not notarized, so macOS asks you to approve it in Privacy & Security on first launch. MacLC is not affiliated with VideoLAN.
