---
name: "Rec"
summary: "Records the screen, webcam, microphone and system audio into one video, and streams to several platforms at once."
category: "Media"
tags:
  - "screen-recorder"
  - "screen-recording"
  - "streaming"
  - "webcam"
  - "video"
  - "menu-bar"
repository: "https://github.com/michaelshimeles/rec-rs"
website: "https://rec-rs.vercel.app"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/michaelshimeles/rec-rs/blob/main/LICENSE-MIT"
download: "https://github.com/michaelshimeles/rec-rs/releases/latest"
freeDownload: true
macos: "15"
arch: "both"
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/michaelshimeles/rec-rs"
  - "https://rec-rs.vercel.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/michaelshimeles/rec-rs/releases/download/v0.1.2/Rec.dmg
    credit: rec-rs contributors
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Rec captures a display or a single window together with your webcam, microphone and system audio, and saves it all as one `.mov` or `.mp4`. The preview shows exactly what will be recorded. Drag the camera picture anywhere in it, give it a shape and a border, then press ⇧⌘R from any app to start.

- Three scenes switch live while recording: screen, screen with camera, and camera alone.
- Apps or windows you pick stay visible to you but are left out of the video, which is handy for a script.
- A replay buffer keeps the last 15 to 300 seconds in memory until you press ⇧⌘S to save them.
- The screen and the camera can be written as two synced files for editing later.
- Streaming goes to YouTube, Twitch, Kick, X or your own server over RTMP or WHIP, to several of them together.

Encoding runs on the Mac's own hardware in H.264, HEVC or ProRes 422, at up to 4K or native resolution. Stream keys are kept in the Keychain. The project studied how OBS Studio is built but shares no code with it, and it covers far fewer sources and has no plug-ins. There is no editor either: cutting happens in another app.

The `rec-rs` command inside the app can pause, resume or stop a running recording from a script. Rec is a notarized universal app for macOS 15 or later. It asks for Screen Recording, camera and microphone access, and checks GitHub for a new version once a day.
