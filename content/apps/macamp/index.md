---
name: "MacAmp"
summary: "Plays music in the windows, skins and shortcuts of Winamp 2.95, with internet radio, CD ripping and visualizers."
category: "Media"
tags:
  - "music-player"
  - "audio-player"
  - "equalizer"
  - "visualization"
  - "streaming"
  - "retro"
alternativeTo:
  - "winamp"
repository: "https://github.com/alexrel/macamp"
website: "https://alexrel.com/macamp"
license: "MIT"
licenseUrl: "https://github.com/alexrel/macamp/blob/main/LICENSE"
download: "https://github.com/alexrel/macamp/releases/latest"
freeDownload: true
macos: "14"
arch: "both"
notarized: false
homebrew: "alexrel/tap/macamp"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/alexrel/macamp"
  - "https://alexrel.com/macamp"
assets:
  - path: ./assets/icon.png
    source: https://github.com/alexrel/macamp/releases/download/v0.20/MacAmp.dmg
    credit: AlexReL
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

MacAmp plays your music in the small skinned windows of Winamp 2.95: a main window, a 10-band equalizer and a playlist editor that snap together. Drop in files or folders, or load any classic `.wsz` skin, and the menus, dialogs and hotkeys behave as they did on Windows. Winamp itself is still a Windows program, while this is a separate Mac app written from scratch.

- Formats include MP3, AAC, FLAC, WAV, AIFF, Ogg Vorbis, Opus and MIDI, with crossfade between tracks.
- Playlists open from M3U, PLS, XSPF and CUE files.
- SHOUTcast and Icecast radio streams show live titles.
- Audio CDs can be played or ripped to FLAC, ALAC, AAC, WAV or AIFF.
- The Media Library also browses Subsonic servers and UPnP or DLNA devices on your network.
- Visualizers cover MilkDrop presets, GOOM and Advanced Visualization Studio.

Optional plug-ins come as separate downloads. One adds FFmpeg for WMA, APE and WavPack, others connect to Jellyfin and Plex or scrobble to Last.fm. MilkDrop preset packs are separate too. Winamp 3 and 5 "Modern" skins do not work, and there are no plans for them.

The interface scales to 150% or 200% for large displays. MacAmp needs macOS 14 or later and runs on Apple silicon and Intel. It is ad-hoc signed and not notarized, so macOS blocks the first launch until you click Open Anyway in Privacy & Security. Move it to Applications first, because the document icon chooser changes files inside the app and signs it again.
