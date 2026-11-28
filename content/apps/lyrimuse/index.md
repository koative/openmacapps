---
name: "Lyrimuse"
summary: "Shows synced lyrics for the song that is playing, word by word, on the desktop, in the menu bar or under the notch."
category: "Media"
tags:
  - lyrics
  - music
  - menu-bar
  - notch
  - last-fm
  - spotify
repository: "https://github.com/Yudaotor/lyrimuse"
website: "https://yudaotor.github.io/lyrimuse/"
license: "GPL-3.0"
licenseUrl: "https://github.com/Yudaotor/lyrimuse/blob/main/LICENSE"
download: "https://github.com/Yudaotor/lyrimuse/releases/latest"
macos: "14"
arch: both
notarized: false
homebrew: "yudaotor/lyrimuse/lyrimuse"
freeDownload: true
featured: false
added: "2026-10-17"
verified: "2026-11-28"
sources:
  - "https://github.com/Yudaotor/lyrimuse"
  - "https://github.com/Yudaotor/lyrimuse/blob/main/LICENSE"
  - "https://github.com/Yudaotor/lyrimuse/releases/tag/v1.14.0"
  - "https://github.com/Yudaotor/lyrimuse/blob/main/docs/feature-list.md"
  - "https://yudaotor.github.io/lyrimuse/"
  - "https://github.com/koative/openmacapps/issues/92"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Yudaotor/lyrimuse/blob/9d74d785be00faca056bc9b5b1575abe7b7820ea/docs/images/app-icon.png
    credit: Lyrimuse contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Lyrimuse is a menu bar app that shows the lyrics of the song you are playing and highlights them word by word. It reads Apple Music, Spotify and Kaset through Automation, and players such as Amazon Music, KKBOX and QQ Music through the system's media session. YouTube Music and Spotify in the browser work after a one-time pairing.

Lyrics can appear in any combination of places:

- a floating line you can drag anywhere on the desktop
- the menu bar, with a second row for the next line or a translation
- a capsule under the notch that expands on hover
- the Touch Bar on MacBook Pros that have one
- a two-column Lyrics Window modelled on Apple Music's lyrics page

It searches sixteen online lyrics sources, including LRCLIB, NetEase Cloud Music and QQ Music, and scores each result to pick the version that fits the track. A translation or romanization can sit under each line. Songs already fetched work offline, and Lyrics Manager lets you edit, re-match or retime any of them. The lyrics are hidden from screenshots and screen sharing.

Plays are logged on the Mac and can be scrobbled to Last.fm and, optionally, ListenBrainz. Discord status, a shareable now-playing page and listening digests are off until you turn them on.

Version 1.14.0 needs macOS 14 or later and has separate Apple silicon and Intel downloads, in 16 interface languages. Releases are signed with the project's own certificate and are not notarized by Apple, so the first launch needs Open Anyway in Privacy & Security. Installing with Homebrew from the developer's tap avoids that step.
