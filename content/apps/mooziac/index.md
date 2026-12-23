---
name: "Mooziac"
summary: "Plays YouTube Music and YouTube videos in a Swift app with synced lyrics, SponsorBlock and a menu bar player."
category: "Media"
tags: ["music", "music-player", "youtube", "lyrics", "menu-bar"]
alternativeTo:
  - spotify
repository: "https://github.com/shirkeharsh/mooziac"
website: "https://mooziac.pages.dev"
license: "MIT"
licenseUrl: "https://github.com/shirkeharsh/mooziac/blob/main/LICENSE"
download: "https://github.com/shirkeharsh/mooziac/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
homebrew: "shirkeharsh/tap/mooziac"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/shirkeharsh/mooziac"
  - "https://github.com/shirkeharsh/mooziac/blob/main/LICENSE"
  - "https://github.com/shirkeharsh/mooziac/releases/tag/v1.2.7"
  - "https://mooziac.pages.dev"
  - "https://github.com/shirkeharsh/homebrew-tap"
assets:
  - path: ./assets/icon.png
    source: https://github.com/shirkeharsh/mooziac/releases/download/v1.2.7/Mooziac.zip
    credit: Mooziac contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Mooziac puts YouTube Music and YouTube videos in one Mac window. Music plays from YouTube Music, which runs inside the app's own web view, while videos open in a separate player window that decodes VP9, AV1 and H.264 on the Mac's hardware.

For music there is a small player in the menu bar, synced line-by-line lyrics from LRCLib and YouTube, and a full-screen lyrics view over a blurred copy of the artwork. Local files in FLAC, ALAC, WAV, MP3, AAC and M4A play next to the streamed library. Plays can be scrobbled to Last.fm and ListenBrainz once you connect an account.

- The video player skips sponsor segments with SponsorBlock, offers picture in picture and has a focus mode without distractions.
- A built-in yt-dlp downloader saves tracks with tags and artwork.
- Playlists import and export as M3U or JSON.
- Global shortcuts and media keys control playback, and trackpad corner taps skip tracks.

Playlists, cache and history are kept in a local SQLite database, and the app contains no analytics.

Spotify streams its own catalogue, while Mooziac draws on YouTube Music and YouTube. Kaset covers the same YouTube Music ground. Mooziac differs in adding a video player and local file playback.

Mooziac needs macOS 13 or later and ships as one Universal build for Apple silicon and Intel. It is ad-hoc signed and not notarized, so macOS asks you to allow it on first launch. The developer's Homebrew tap installs the same disk image.
