---
name: "Vibe"
summary: "Plays music files you drop on its window, drawing each track as a full waveform you click to seek."
category: "Media"
tags:
  - music-player
  - audio-player
  - music
  - waveform
alternativeTo:
  - foobar2000
repository: "https://github.com/cmicali/vibe"
website: "https://vibeplayer.app"
license: "Apache-2.0"
licenseUrl: "https://github.com/cmicali/vibe/blob/main/LICENSE"
download: "https://github.com/cmicali/vibe/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
homebrew: "cmicali/tap/vibe"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/cmicali/vibe"
  - "https://github.com/cmicali/vibe/blob/main/LICENSE"
  - "https://github.com/cmicali/vibe/releases/tag/v1.17"
  - "https://vibeplayer.app"
  - "https://apps.apple.com/us/app/vibe-music-player/id1582482361"
  - "https://github.com/cmicali/homebrew-tap/blob/main/Casks/vibe.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/cmicali/vibe/releases/download/v1.17/Vibe-macOS-universal-1.17.zip
    credit: Vibe contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Vibe plays the audio files you drop on its window, a single track or a whole folder, without importing anything into a library. Each track appears as a waveform across the window, and a click anywhere on it jumps to that point. Tags, artwork and waveforms are read in the background and cached, so a folder opens faster the second time.

Playback runs through Vibe's own CoreAudio engine rather than a third-party one. Supported formats include MP3, AAC, FLAC, ALAC, WavPack and Monkey's Audio. DSD (DSF), Ogg Opus and Vorbis, WAV and AIFF play too. It asks the output device for each track's sample rate and tells you whether the path is bit-perfect, and an exclusive mode takes sole use of the device.

- Single keys skip forward or back by 8, 16 or 32 bars when the tempo is known, or by seconds when it is not.
- BPM and key detection, pitch control and latching DJ effects such as a low-kill filter, reverb and delay.
- Themes you edit in Settings and share as a file.
- Playlists saved as M3U, and the interface in 30 languages.

Compared with foobar2000, which also plays local files in many formats, Vibe has no library to build and no component system. It keeps to the files on disk and the waveform view.

Version 1.17 needs macOS 13 or later. The universal download runs on Apple silicon and Intel, and it is signed and notarized. The same player is on the Mac App Store and for iPhone and iPad.
