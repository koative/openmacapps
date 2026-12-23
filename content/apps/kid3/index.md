---
name: "Kid3"
summary: "Edits tags of many audio files at once, turns file names into tags and back, and imports album data from Discogs or MusicBrainz."
category: "Media"
tags:
  - music
  - metadata
  - tagging
  - audio
  - cross-platform
alternativeTo:
  - mp3tag
repository: "https://github.com/KDE/kid3"
website: "https://kid3.kde.org/"
license: "GPL-2.0-or-later"
licenseUrl: "https://github.com/KDE/kid3/blob/master/LICENSE"
download: "https://kid3.kde.org/"
arch: both
notarized: true
freeDownload: true
homebrew: "kid3"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/KDE/kid3"
  - "https://github.com/KDE/kid3/blob/master/LICENSE"
  - "https://kid3.kde.org/"
  - "https://formulae.brew.sh/cask/kid3"
assets:
  - path: ./assets/icon.png
    source: https://github.com/KDE/kid3/blob/master/src/app/qt/kid3.icns
    credit: Urs Fleisch and Kid3 contributors
    license: GPL-2.0-or-later; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Kid3 opens a folder of audio files and lets you select a whole album to set its artist, title, year and genre in one step. File names can be turned into tags, and tags into file and folder names, using a format you define.

It reads and writes MP3, FLAC, Ogg Vorbis, Opus, MP4/AAC, WMA, WAV, AIFF, DSF, Monkey's Audio, WavPack and Matroska files, along with tracker modules such as MOD and XM. When an MP3 carries ID3v1, ID3v2 and APE tags, each can be edited separately. Kid3 also converts between ID3v1.1, ID3v2.3 and ID3v2.4.

- Album data comes from MusicBrainz, Discogs, gnudb.org or Amazon.
- Synchronized lyrics can be edited, imported and exported as LRC files.
- Tags export as CSV, HTML or a playlist.
- Rules fix upper and lower case or replace strings while you tag.
- Scripts in QML and JavaScript automate repeated jobs.

Mp3tag covers the same batch tagging on Windows and the Mac. Kid3 also runs on Linux and Android, and its Mac bundle carries `kid3-cli`, a command-line version for scripts.

The project is part of KDE. Version 3.10.2 has separate disk images for Apple silicon and Intel, both signed with KDE's Developer ID and notarized. Homebrew lists macOS 13 as the minimum. An extra Qt 5 build serves Macs from OS X 10.10 up to macOS 10.15.
