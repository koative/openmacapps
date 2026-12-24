---
name: "Segue"
summary: "Broadcast playout for radio and podcasts with playlists, crossfades, trims, cue timers and loudness normalisation."
category: "Media"
tags:
  - audio
  - music
  - native
repository: "https://github.com/pearcenuk/Segue"
website: "https://segue.npearce.me"
license: "MIT"
licenseUrl: "https://github.com/pearcenuk/Segue/blob/main/LICENSE"
download: "https://github.com/pearcenuk/Segue/releases/latest"
macos: "26"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/pearcenuk/Segue"
  - "https://github.com/pearcenuk/Segue/blob/main/LICENSE"
  - "https://github.com/pearcenuk/Segue/releases"
  - "https://segue.npearce.me"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/pearcenuk/Segue/HEAD/Segue/Assets.xcassets/AppIcon.appiconset/Segue.png"
    credit: "Neil Pearce"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Space to start or pause a radio or podcast playlist with automatic advance, VU meters, and a show-end clock. Drag rows to reorder tracks, double-click to play immediately, and assign color tags to group items like ads or jingles.

Playlists auto-save between launches and export as JSON for moving shows between Macs. Files on mounted SMB or NAS volumes remain in the list with a warning icon while unmounted, and reconnect once you mount the drive in Finder without a restart.

- Crossfade transitions use linear or equal-power curves with per-track durations.
- A waveform editor sets In and Out trim points and a cue point for an on-air countdown timer.
- Pause rows stop playback and can loop a bed track toggled with the B key.
- A timestamped play log exports to CSV for music-licensing reports.

Segue requires macOS 26 (Tahoe) or later. Loudness normalization targets -23 dBFS RMS during playback, boosting quiet tracks only up to a 0 dB ceiling. The play log clears on quit, so export it before closing. Segue is not notarized; on first launch, right-click the app and choose Open. The developer says it was built entirely with Claude Code and is provided as-is.
