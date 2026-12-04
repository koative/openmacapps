---
name: "MySpotify"
summary: "Plays Spotify in an unofficial desktop client with scrolling lyrics, music videos, video podcasts and a floating lyrics line."
category: "Media"
tags:
  - music
  - music-player
  - lyrics
  - streaming
  - cross-platform
repository: "https://github.com/margbug01/MySpotify"
website: "https://margbug01.github.io/MySpotify/"
license: "AGPL-3.0"
licenseUrl: "https://github.com/margbug01/MySpotify/blob/main/LICENSE"
download: "https://github.com/margbug01/MySpotify/releases/latest"
macos: "12"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/margbug01/MySpotify"
  - "https://github.com/margbug01/MySpotify/blob/main/LICENSE"
  - "https://github.com/margbug01/MySpotify/releases/tag/v0.4.50"
  - "https://margbug01.github.io/MySpotify/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/margbug01/MySpotify/blob/main/resources/icon.png
    credit: MySpotify contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

MySpotify plays your Spotify library in a desktop window drawn with the MyGo toolkit rather than a wrapped web page. Browsing works before sign-in. You sign in on Spotify's own page when you want to listen, and free accounts play whole songs.

Audio is decrypted by the FairPlay module in the Mac's own web engine, the same route a browser takes, at 128 kbps AAC. Most of the official app is there: daily mixes, charts, likes and follows, editing your playlists, the queue, radio and recently played.

- Timed lyrics come from Spotify, NetEase Cloud Music and LRCLIB, and scroll with the song, with a Chinese translation line when one exists.
- Desktop lyrics float the current line above every window, and clicks pass through when it is locked.
- Songs with a music video carry an MV tag, and video podcasts show their picture with a transcript that highlights word by word.
- Played songs stay cached on disk in their encrypted form, up to a limit you set.

MySpotify has no connection to Spotify and uses the web player's internal interfaces, not a public API. Spotify can change those at any time, and using a third-party client likely breaks its terms and could get an account restricted. Use your own account only. The app has no analytics and talks only to Spotify, the lyrics sources, Gravatar and GitHub.

Version 0.4.50 needs macOS 12 or later and comes as separate Apple silicon and Intel disk images. It is ad-hoc signed and not notarized, so the first launch needs Open Anyway. The interface is in English, Simplified and Traditional Chinese, Italian and Japanese.
