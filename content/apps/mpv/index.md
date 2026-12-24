---
name: "mpv"
summary: "A minimal, keyboard-driven media player that handles a very wide range of video, audio and subtitle formats."
category: "Media"
tags: ["video", "audio", "cross-platform", "video-player"]
alternativeTo:
  - potplayer
  - quicktime-player
repository: "https://github.com/mpv-player/mpv"
website: "https://mpv.io"
license: "GPL-2.0-or-later"
licenseUrl: "https://github.com/mpv-player/mpv/blob/master/Copyright"
download: "https://github.com/mpv-player/mpv/releases"
freeDownload: true
featured: false
added: "2026-10-17"
verified: "2026-12-24"
sources: ["https://github.com/mpv-player/mpv", "https://github.com/mpv-player/mpv/blob/master/Copyright", "https://github.com/mpv-player/mpv/releases", "https://mpv.io", "https://mpv.io/installation/", "https://mpv.io/manual/master/", "https://github.com/mpv-player/mpv/blob/master/README.md", "https://potplayer.tv/"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://raw.githubusercontent.com/mpv-player/mpv/master/TOOLS/osxbundle/mpv.app/Contents/Resources/icon.icns", "credit": "mpv contributors", "license": "GPL-2.0-or-later repository asset; mpv name and logo retained by the project"}]
---

Drag a video onto mpv or pass it a file or URL on the command line, and it plays in a bare window with a small on-screen controller. There is no media library and no preferences window. You control playback mostly from the keyboard, and change behavior by editing text files such as mpv.conf and input.conf.

- Lua and JavaScript scripts add features and key bindings.
- A watch-later command saves your position so a file resumes where you left it.
- Web video plays through yt-dlp, which you install separately.
- Hardware decoding is available but off by default.

PotPlayer is released only for Windows, so mpv is one way to get a highly configurable player on a Mac. Version 0.42.0 added menu navigation for DVD and Blu-ray and playback of disc images, though what a build includes depends on how it was compiled.

The project requires macOS 10.15 or later. Its GitHub releases carry Apple silicon and Intel archives made by automated builds for newer macOS versions, which mpv.io describes as mainly for testing. The same site lists unofficial packages, including MacPorts and Homebrew. The code is GPL version 2 or later by default, with an LGPL build option.
