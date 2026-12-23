---
name: "Kodi"
summary: "A media center that builds a library from your media and plays nearly all audio and video formats, including over the network."
category: "Media"
tags: ["video", "music", "media-center", "cross-platform", "video-player"]
alternativeTo:
  - plex
  - infuse
  - windows-media-player
repository: "https://github.com/xbmc/xbmc"
website: "https://kodi.tv"
license: "GPL-2.0-or-later"
licenseUrl: "https://github.com/xbmc/xbmc/blob/master/LICENSE.md"
download: "https://kodi.tv/download/macos"
macos: "11"
arch: both
notarized: true
freeDownload: true
homebrew: "kodi"
featured: false
added: "2026-10-17"
verified: "2026-11-08"
sources: ["https://github.com/xbmc/xbmc", "https://github.com/xbmc/xbmc/blob/master/LICENSE.md", "https://kodi.tv/download/macos", "https://github.com/xbmc/xbmc/blob/master/LICENSES/README.md", "https://raw.githubusercontent.com/xbmc/xbmc/master/README.md", "https://mirrors.kodi.tv/releases/osx/", "https://firecore.com/infuse", "https://www.plex.tv/your-media/"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://raw.githubusercontent.com/xbmc/xbmc/master/tools/darwin/packaging/media/osx/icon.iconset/icon_256x256.png", "credit": "Team Kodi / XBMC Foundation", "license": "Kodi logo; trademark of the XBMC Foundation, not covered by the GPL-2.0-or-later code license"}]
screenshots: []
---

Kodi turns a Mac into a home-theatre front end. You point it at your media, and it scans it into a personal library with box covers, descriptions and fan art. From there you browse and play from the couch, since the interface is built to be driven with a remote control.

It plays nearly all common audio and video formats and was designed with network playback in mind, so media can be streamed from elsewhere in the house or straight from the internet. Playlists, slideshows, a weather forecast and audio visualisations come with it. The look is set by a skinning engine, and add-ons, mostly written in Python and XML, extend and customise the rest.

The project dates from 2003 and is run by the non-profit XBMC Foundation with volunteer developers. The interface is translated into more than 70 languages, and the same app runs on Windows, Linux, BSD, Android, iOS and tvOS.

Team Kodi publishes separate builds for Apple silicon and Intel. The 21.3 Apple silicon DMG is notarized and needs macOS 11 or later.

Plex organises your files in Plex Media Server and streams them to Plex apps on your other devices, so the library and the player live on different machines. Infuse is a player for iPhone, iPad, Apple TV, Mac and Apple Vision. Kodi keeps the library and the player together on the machine it runs on, and that machine need not be an Apple one.
