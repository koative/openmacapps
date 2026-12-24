---
name: "mkchromecast"
summary: "Streams Mac audio to Google Cast and Sonos speakers, with an optional beta menu bar controller."
category: "Media"
tags:
  - audio
  - streaming
  - menu-bar
repository: "https://github.com/muammar/mkchromecast"
website: "https://mkchromecast.com"
license: "MIT"
licenseUrl: "https://github.com/muammar/mkchromecast/blob/master/LICENSE"
download: "https://github.com/muammar/mkchromecast/releases"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
maintenance: unmaintained
maintenanceNote: "Latest tagged release is from December 2017 (checked 2026-11-06)."
sources:
  - "https://github.com/muammar/mkchromecast"
  - "https://github.com/muammar/mkchromecast/blob/master/LICENSE"
  - "https://github.com/muammar/mkchromecast/releases"
  - "https://mkchromecast.com"
---

Route whatever plays on your Mac to a Google Cast device or Sonos speaker across the room. Built in Python 3, mkchromecast streams live system audio from the terminal and supports multi-room groups as well as casting video files. It defaults to MP3 at 44100 Hz and 192 kbps over node.js, and you can adjust the sample rate and bitrate with flags; changing codecs requires ffmpeg or Linux parec.

You can install the macOS app via Homebrew Cask or run it from source, though macOS always requires BlackHole to capture audio. A beta system tray menu adds graphical controls if you install PyQt5. When using the app build, checking for updates points you to download the newest DMG.

- Sonos playback needs the optional soco Python module installed separately.
- Optional ffmpeg support enables lossy and lossless codecs such as Ogg Vorbis, AAC, Opus, WAV, and FLAC, plus higher-resolution audio up to 24-bit/96 kHz.
- Installing yt-dlp lets you cast YouTube URLs and other supported sites headlessly.
- Manual host IP flags help when your Mac has multiple network connections or automatic detection fails.

Audio delay can reach eight seconds on some backends, and the default node.js server may drop and restart automatically. The maintainer notes limited time and asks for contributors, while the latest tagged macOS release dates back to December 2017 despite recent repository pushes.
