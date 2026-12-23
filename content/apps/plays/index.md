---
name: "Plays"
summary: "Plays several videos or songs side by side in one window, with HDR, subtitles, streams and casting."
category: "Media"
tags:
  - video-player
  - audio-player
  - subtitles
  - streaming
alternativeTo:
  - quicktime-player
  - potplayer
repository: "https://github.com/velocityzen/Plays"
website: "https://github.com/velocityzen/Plays"
license: "MIT"
licenseUrl: "https://github.com/velocityzen/Plays/blob/main/LICENSE"
download: "https://github.com/velocityzen/Plays/releases/latest"
freeDownload: true
macos: "11"
arch: apple-silicon
notarized: true
homebrew: velocityzen/tap/plays
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/velocityzen/Plays"
  - "https://github.com/velocityzen/Plays/blob/main/LICENSE"
  - "https://github.com/velocityzen/Plays/releases/tag/0.9.0"
  - "https://github.com/velocityzen/Plays/blob/main/docs/keyboard.md"
  - "https://github.com/velocityzen/Plays/blob/main/docs/failures.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/velocityzen/Plays/releases/download/0.9.0/Plays-0.9.0-macos-aarch64.dmg
    credit: Plays contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Drop a few videos on Plays and they run next to each other, each in its own block with its own controls. The same files can play one after another as a playlist instead. Blocks can be dragged between windows, and one key hides the whole interface.

QuickTime Player opens one file per window and few formats. Plays carries FFmpeg, so it handles most files, network streams and playlist files without extra codecs.

- HDR10, HLG and Dolby Vision video appears brighter than normal content on screens that allow it.
- Text and picture subtitles are read from inside the file or from beside it, and can be matched to the speech when the timing is off.
- Speed goes from a quarter to four times without changing the pitch.
- Intros and credits can be skipped, and each file resumes where you stopped.
- Every block can use its own sound output, including AirPlay speakers.

Plays also sends video to other devices: Apple TV, Chromecast, DLNA televisions or another computer with Plays. AirPlay devices have been tested on real hardware. Chromecast has not.

People who like the keyboard get a command palette, changeable shortcuts, Lua scripts and a `plays` command, which stays off until you allow it.

The Mac version is for Apple silicon only and is notarized. It includes everything it needs and updates itself. The app is built for macOS 11 or later, although picture in picture needs macOS 26. A Linux version exists as well.
