---
name: "Spotube"
summary: "Plays music from sources that plugins add, alongside the local library, with synced lyrics and no telemetry."
category: "Media"
tags: ["music", "music-player", "streaming", "lyrics", "plugins", "cross-platform"]
alternativeTo:
  - spotify
  - apple-music
repository: "https://github.com/team-spotube/spotube"
website: "https://spotube.org"
license: "AGPL-3.0"
licenseUrl: "https://github.com/team-spotube/spotube/blob/master/LICENSE"
download: "https://github.com/team-spotube/spotube/releases/latest"
macos: "12"
arch: both
notarized: false
freeDownload: true
homebrew: "team-spotube/apps/spotube"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/team-spotube/spotube"
  - "https://github.com/team-spotube/spotube/blob/master/LICENSE"
  - "https://github.com/team-spotube/spotube/releases/tag/v6.1.0"
  - "https://spotube.org"
  - "https://github.com/team-spotube/homebrew-apps"
assets:
  - path: ./assets/icon.png
    source: https://github.com/team-spotube/spotube/releases/download/v6.1.0/Spotube-macos-apple-silicon.dmg
    credit: Spotube contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Spotube is a music player whose catalogue comes from plugins. You install a plugin for the service you want, and it supplies search, metadata, playlists and the audio stream, while playback itself runs on your Mac. Spotify streams its own licensed catalogue; Spotube has none and plays what the installed plugin can reach. Community plugins cover video platforms and alternative front ends, and you can write your own from the project's template.

Version 6.1 adds a local library beside the plugin sources, so the music files already on your Mac play with their tags intact. A file explorer browses folders of them. Time-synced lyrics come from public lyric databases and work whichever source plugin is playing.

- Playlists can be imported and synced from other music services or kept locally.
- Tracks can be downloaded with tagged metadata.
- Installable theme packages restyle colours, fonts and icons.
- A separate plugin scrobbles to Last.fm.

The project collects no diagnostics or usage data. The app is built with Compose Multiplatform and also runs on Windows, Linux and Android.

The Mac downloads are separate disk images for Apple silicon and Intel, and need macOS 12 or later. They are ad-hoc signed and not notarized, so macOS blocks the first launch until you allow it under Privacy & Security in System Settings. Homebrew users can install it from the project's own tap.
