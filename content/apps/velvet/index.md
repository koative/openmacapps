---
name: "Velvet"
summary: "Plays YouTube Music in a SwiftUI window with your library, search, queue and a mini player."
category: "Media"
tags:
  - "music-player"
  - "music"
  - "streaming"
  - "youtube"
alternativeTo:
  - "spotify"
repository: "https://github.com/notaaryansh/velvet"
website: "https://notaaryansh.github.io/velvet/"
license: "AGPL-3.0"
licenseUrl: "https://github.com/notaaryansh/velvet/blob/main/LICENSE"
download: "https://github.com/notaaryansh/velvet/releases/latest"
freeDownload: true
macos: "15"
arch: "apple-silicon"
notarized: true
homebrew: "notaaryansh/tap/velvet"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/notaaryansh/velvet"
  - "https://github.com/notaaryansh/velvet/releases/tag/v0.1.4"
  - "https://notaaryansh.github.io/velvet/"
  - "https://github.com/notaaryansh/velvet/blob/main/README.md"
  - "https://github.com/notaaryansh/velvet/blob/main/Sources/Velvet/Services/AuthManager.swift"
  - "https://github.com/notaaryansh/velvet/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/notaaryansh/velvet/blob/main/Resources/AppIcon.icns", "credit": "Velvet contributors", "license": "AGPL-3.0; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Velvet gives YouTube Music its own Mac window, so your playlists no longer live in a browser tab. Sign in with your YouTube account and the home feed, liked songs, playlists and history appear as they do on the website.

Playback goes through YouTube's own player. A Premium subscription therefore works as usual, what you play counts toward your history, and an account without Premium keeps its normal limits.

- Command-F opens search, with suggestions as you type.
- Charts and new releases have their own pages.
- Shuffle carries on with similar songs when the queue ends.
- A mini player stays above other windows.
- Closing the main window leaves the music running.

If you use Spotify, this only makes sense when your music already lives with Google: Velvet plays the YouTube Music catalog and cannot open Spotify playlists. It is also a small app. There is no equalizer, no downloads for offline listening and no lyrics view in the feature list.

Velvet is unofficial and has no connection to Google. You sign in on Google's page inside the app, and the session cookies stay in the app's own web storage on your Mac, where Velvet uses them to sign its requests. An unofficial client can stop working whenever YouTube changes its service.

The project is young. Version 0.1.4 needs an Apple silicon Mac with macOS 15 or later, and the build is signed and notarized.
