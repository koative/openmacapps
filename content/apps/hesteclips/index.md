---
name: "HesteClips"
summary: "Keeps the last minutes of a game in memory, saves them as a clip with a key or your voice, and trims clips in its own editor."
category: "Media"
tags:
  - screen-recorder
  - screen-recording
  - replay-buffer
  - gaming
  - video-editing
  - cross-platform
alternativeTo:
  - medal
repository: "https://github.com/Kaillr/hesteclips"
website: "https://github.com/Kaillr/hesteclips"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/Kaillr/hesteclips/blob/main/LICENSE"
download: "https://github.com/Kaillr/hesteclips/releases/latest"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/Kaillr/hesteclips"
  - "https://github.com/Kaillr/hesteclips/blob/main/LICENSE"
  - "https://github.com/Kaillr/hesteclips/releases/tag/v1.11.0"
  - "https://medal.tv/"
  - "https://support.medal.tv/support/solutions/articles/48001271455-platform-support-on-medal-tv"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Kaillr/hesteclips/blob/main/crates/app/assets/icon-1024.png
    credit: HesteClips contributors
    license: GPL-3.0-or-later; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

HesteClips records while you play but writes nothing to disk until you ask. Press Option-F10 after a good moment and the buffered part, one minute unless you change it, is saved to the library. With a microphone set up, saying "hashtag HesteClip that" saves it too, and the phrase is recognised on the Mac.

- The buffer holds from 5 seconds to an hour, and a full recording can run beside it.
- Screen, a single window, webcam, microphone and the sound of individual apps are separate sources, with their own audio tracks if you want them.
- Clips from Counter-Strike 2, Dota 2 and League of Legends are named after what happened, such as a triple kill.
- The editor trims, cuts out parts, crops to 9:16 and exports a copy that fits a size limit.
- Streams go to Twitch, YouTube, Kick or your own server from the same capture.

Medal records the same way on Windows and puts clips on its own site, but it no longer supports a Mac app. HesteClips keeps clips as files in your Movies folder, sorted by game. Uploading is optional and goes to a HesteFiles account you connect.

Version 1.11.0 needs an Apple silicon Mac with macOS 13 or later. The app is ad-hoc signed and not notarized, so macOS blocks the first launch until you choose Open Anyway in Privacy & Security. Updates download in the background and install when you quit. Windows and Linux builds come from the same Rust code, and the disk image includes FFmpeg.
