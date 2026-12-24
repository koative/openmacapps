---
name: "Lyric Fever"
summary: "Shows time-synced lyrics for Spotify and Apple Music in the menu bar, a karaoke window or a fullscreen view."
category: "Media"
tags:
  - lyrics
  - music
  - menu-bar
  - translation
  - native
repository: https://github.com/aviwadhwa2003/LyricFever
website: https://github.com/aviwadhwa2003/LyricFever
license: "MIT"
licenseUrl: https://github.com/aviwadhwa2003/LyricFever/blob/main/LICENSE
download: https://github.com/aviwadhwa2003/LyricFever/releases
macos: "15"
homebrew: "lyric-fever"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/aviwadhwa2003/LyricFever
  - https://github.com/aviwadhwa2003/LyricFever/blob/main/LICENSE
  - https://github.com/aviwadhwa2003/LyricFever/releases
  - https://github.com/aviwadhwa2003/LyricFever/blob/v3.3/LyricFever/Views/OnboardingView/ApiView.swift
  - https://formulae.brew.sh/cask/lyric-fever
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/aviwadhwa2003/LyricFever/main/LyricFever/Support%20Files/Assets.xcassets/AppIcon.appiconset/Icon-1024.png
    credit: "Avi Wadhwa"
    license: "MIT; upstream project asset, trademarks retained"
---

Start a song in the Spotify desktop app or Apple Music and Lyric Fever shows the line being sung in the menu bar, moving along with the track. If you want more than one line at a glance, it can also float the words over your other windows or fill the screen with them.

- Karaoke mode keeps a lyric popup on screen, with settings such as font color.
- Fullscreen mode is modeled on Apple Music and takes its colors from the album art.
- Translation uses Apple's on-device APIs, and Japanese lyrics can be romanized.
- Fetched lyrics are stored on the Mac, so they are available offline later.

Lyrics come from Spotify, with LRCLIB and NetEase as backups. Setup asks you to log in to Spotify for that reason. Apple Music songs are matched to their Spotify equivalents to find the words. Changes on Spotify's side have broken that login before, and the fix arrived in an app update.

The app requires macOS Sequoia (15) or later and installs from a DMG or with `brew install lyric-fever`. It includes Amplitude analytics and uses Sparkle for updates. Its author calls it a spiritual successor to LyricsX and reports much lower CPU use.
