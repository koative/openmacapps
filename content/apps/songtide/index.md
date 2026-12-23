---
name: "Songtide"
summary: "Plays YouTube Music in a Mac window with an equalizer, visualizer, synced lyrics, a menu bar mini player and a widget."
category: "Media"
tags:
  - music-player
  - youtube
  - lyrics
  - equalizer
  - menu-bar
  - widgets
alternativeTo:
  - spotify
repository: "https://github.com/dcoded-dev/songtide"
website: "https://songtide.dcoded.dev"
license: "GPL-3.0"
licenseUrl: "https://github.com/dcoded-dev/songtide/blob/main/LICENSE"
download: "https://songtide.dcoded.dev"
macos: "15"
arch: both
notarized: true
freeDownload: true
homebrew: "dcoded-dev/tap/songtide"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/dcoded-dev/songtide"
  - "https://github.com/dcoded-dev/songtide/blob/main/LICENSE"
  - "https://github.com/dcoded-dev/songtide/releases/tag/v1.2.1"
  - "https://songtide.dcoded.dev"
  - "https://github.com/dcoded-dev/homebrew-tap/blob/main/Casks/songtide.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/dcoded-dev/songtide/blob/main/Songtide/Resources/Assets.xcassets/AppIcon.appiconset/icon_256.png
    credit: Songtide contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Songtide wraps YouTube Music in a Mac interface. The website runs in a web view with its own navigation and player hidden, and Songtide draws a sidebar, toolbar, menus and player bar around it in SwiftUI and AppKit. You sign in with your own Google account, and what you can play depends on that account. Compared with Spotify, songs and playlists come from YouTube Music, and Songtide supplies the Mac interface around them.

On top of the service it adds:

- a 10-band equalizer that affects only Songtide's playback;
- a MilkDrop visualizer through Butterchurn, with lyrics over it;
- synced lyrics from LRCLIB in a floating window;
- a menu bar mini player, a desktop widget and a Control Center control;
- media keys, Now Playing, track notifications, an output picker and a sleep timer.

Last.fm scrobbling and a Discord status are optional and off by default. Launchers and scripts can control playback through Shortcuts, Siri, AppleScript and `songtide://` links that play a video, open a playlist or run a search.

Songtide is an independent app with no tie to Google. It needs macOS 15 or later and is a universal build. Version 1.2.1 is signed and notarized, updates itself, and is also available from the developer's Homebrew tap.
