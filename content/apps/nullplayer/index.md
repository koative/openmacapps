---
name: "NullPlayer"
summary: "Plays local files, media servers, YouTube and radio in Audion, Winamp 5, Windows Media Player, Sonique and AIMP skins."
category: "Media"
tags:
  - music-player
  - audio-player
  - streaming
alternativeTo:
  - winamp
  - windows-media-player
  - roon
repository: "https://github.com/ad-repo/nullplayer"
website: "https://nullplayer.fyi"
license: "GPL-3.0-only"
licenseUrl: "https://github.com/ad-repo/nullplayer/blob/main/LICENSE"
download: "https://github.com/ad-repo/nullplayer/releases/latest"
macos: "14"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-19"
icon: "./assets/icon.png"
sources:
  - "https://github.com/ad-repo/nullplayer"
  - "https://github.com/ad-repo/nullplayer/blob/main/LICENSE"
  - "https://github.com/ad-repo/nullplayer/releases/tag/0.36.0"
  - "https://nullplayer.fyi/skins/museum/"
  - "https://nullplayer.fyi"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/ad-repo/nullplayer/main/Sources/NullPlayer/Resources/AppIcon.png"
    credit: "NullPlayer project"
    license: "GPL-3.0-only with NullPlayer trademark terms; upstream app icon, trademarks retained"
---

NullPlayer plays music and video from local folders, YouTube, internet radio and Plex, Jellyfin, Emby, Navidrome or Subsonic servers in one library. It wears skins from Winamp and other classic players. The README says the code was written clean-room and contains no Winamp source code. It needs macOS 14 or later, and the DMG is signed with a Developer ID and notarized. The code is GPL-3.0-only with an added trademark term: the NullPlayer name, logo and icon are not licensed, so modified versions must use their own name and branding.

## Skins

NullPlayer runs classic Winamp `.wsz` skins. It also runs these formats and can switch skins during playback:

- Winamp 5 and ClassicPro `.wal`. ClassicPro needs its installer, which you supply.
- Windows Media Player 7 to 12 `.wmz`, with JScript sandboxed.
- Audion faces, from Panic's discontinued Mac MP3 player.
- Sonique `.sgf` in all three modes.
- AIMP 2 to 5.

Only one default skin ships. The [NullPlayer Skin Museum](https://nullplayer.fyi/skins/museum/) lists about 2,500 more that the developer has tested in the app.

## Library

- List, Cover Flow and Tiles views, and scrobbling to servers.
- Playlists mixing local files, servers, YouTube, radio and video.
- Track Radio, which queues songs like one you pick.
- Cue sheets as separate tracks, or split into tagged files.
- YouTube channels, with audio or 4K video downloads, and a stream ripper. Both need yt-dlp and ffmpeg from Homebrew.

## Sound and casting

- EQ profiles: 31-band curves per track, album or artist, kept when casting.
- Gapless, crossfades, normalization, 0.25x to 4x speed and 432 Hz tuning.
- WOW stereo widening and TruBass.
- Casting to Sonos with per-room volume, Chromecast, DLNA and AirPlay.

## Data, AI and CLI

- A Data tab charts every play across sources: a yearly heatmap, top artists, genres, shows, stations and speakers.
- An MCP server lets an AI client such as Claude query your library and answer questions about it, or play and change skins. It is off by default.
- A headless CLI searches, plays and casts, with album art in the terminal.

## Visuals and more

- MilkDrop, Geiss, Goom, AVS with a live preset editor, Corona and Tripex, castable to a TV in 4K on macOS 14.2 or later.
- A VU meter, a spectrogram and beat-reactive album art.
- MKV, MP4, MOV, AVI and WebM video.
- A menu-bar mini player and Discord status.
