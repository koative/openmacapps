---
name: "IPTVnator"
summary: "An IPTV player for M3U playlists and Xtream Codes or Stalker portals, with a programme guide and favourites."
category: "Media"
tags:
  - video
  - streaming
  - cross-platform
  - video-player
alternativeTo:
  - tivimate
repository: https://github.com/4gray/iptvnator
website: https://4gray.github.io/iptvnator/
license: "MIT"
licenseUrl: https://github.com/4gray/iptvnator/blob/master/LICENSE.md
download: https://github.com/4gray/iptvnator/releases
macos: "12"
arch: both
freeDownload: true
homebrew: "iptvnator"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
screenshots:
  - src: ./assets/dashboard-dark.webp
    alt: IPTVnator's dark dashboard with Continue Watching and favourite live channels.
    source: https://github.com/4gray/iptvnator/blob/52462418615b4e928db49109884dee22cfc3292d/apps/website/public/screenshots/dashboard-cinematic.webp
    credit: "4gray and IPTVnator contributors"
  - src: ./assets/series-details.webp
    alt: A series detail page with season tabs, episode thumbnails and playback controls.
    source: https://github.com/4gray/iptvnator/blob/52462418615b4e928db49109884dee22cfc3292d/apps/website/public/screenshots/series-details-cinematic.webp
    credit: "4gray and IPTVnator contributors"
  - src: ./assets/settings-light.webp
    alt: IPTVnator's light settings page with theme, cover size and startup options.
    source: https://github.com/4gray/iptvnator/blob/dc4b33991d640fa353b698f316dbd863e44bfef4/apps/website/public/blog/v0-24/screenshots/settings-light.png
    credit: "4gray and IPTVnator contributors"
sources:
  - https://github.com/4gray/iptvnator
  - https://github.com/4gray/iptvnator/blob/master/LICENSE.md
  - https://github.com/4gray/iptvnator/releases
  - https://formulae.brew.sh/cask/iptvnator
  - https://4gray.github.io/iptvnator/download/macos/
  - https://github.com/4gray/iptvnator/blob/master/docs/features.md
  - https://play.google.com/store/apps/details?id=ar.tvplayer.tv
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/4gray/iptvnator/master/apps/web/src/assets/icons/favicon.icns
    credit: "4gray and IPTVnator contributors"
    license: "MIT repository asset; trademarks retained"
  - path: ./assets/dashboard-dark.webp
    source: https://github.com/4gray/iptvnator/blob/52462418615b4e928db49109884dee22cfc3292d/apps/website/public/screenshots/dashboard-cinematic.webp
    credit: "4gray and IPTVnator contributors"
    license: MIT
  - path: ./assets/series-details.webp
    source: https://github.com/4gray/iptvnator/blob/52462418615b4e928db49109884dee22cfc3292d/apps/website/public/screenshots/series-details-cinematic.webp
    credit: "4gray and IPTVnator contributors"
    license: MIT
  - path: ./assets/settings-light.webp
    source: https://github.com/4gray/iptvnator/blob/dc4b33991d640fa353b698f316dbd863e44bfef4/apps/website/public/blog/v0-24/screenshots/settings-light.png
    credit: "4gray and IPTVnator contributors"
    license: MIT
---

IPTVnator plays the TV streams you already have access to. Add an M3U or M3U8 playlist from a file or web address, or sign in to an Xtream Codes or Stalker portal, then browse channels, films and series.

The app supplies no channels or subscriptions. The project also warns about unofficial websites using its name, so download from its own site or GitHub.

- An XMLTV guide shows current and upcoming programs, with a multi-channel timeline and catch-up where your provider offers it.
- Favorites and watch history work across playlists, and films and episodes resume where you stopped.
- Portal films and episodes can be downloaded to watch later.
- Built-in players support picture-in-picture, and streams can go to MPV, VLC or IINA instead.
- Posters, cast and plot details from TMDB are optional and need your own API key.

TiviMate handles the same playlist types, but it is designed for Android TV and a remote control. IPTVnator runs on the Mac and offers a phone remote for the desktop player.

Builds are signed and notarized for Apple silicon and Intel, and need macOS 12 or later. A self-hosted web version also runs with Docker, though it lacks the download manager, external-player launching and the XMLTV guide for M3U playlists. An embedded MPV player is available on desktop but still marked experimental.
