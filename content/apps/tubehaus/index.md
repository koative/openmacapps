---
name: "TubeHaus"
summary: "Plays YouTube without a Google account, keeping subscriptions, history and recommendations on your Mac."
category: "Media"
tags: ["youtube", "video", "video-player", "privacy", "self-hosted", "cross-platform"]
repository: "https://github.com/biolend83/tubehaus"
website: "https://github.com/biolend83/tubehaus"
license: "AGPL-3.0"
licenseUrl: "https://github.com/biolend83/tubehaus/blob/main/LICENSE"
download: "https://github.com/biolend83/tubehaus/releases/latest"
macos: "10.13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/biolend83/tubehaus"
  - "https://github.com/biolend83/tubehaus/blob/main/LICENSE"
  - "https://github.com/biolend83/tubehaus/tree/mac-app"
  - "https://github.com/biolend83/tubehaus/releases/tag/app-v2.6.0"
assets:
  - path: ./assets/icon.png
    source: https://github.com/biolend83/tubehaus/blob/mac-app/desktop/src/main/resources/icon.png
    credit: TubeHaus contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

TubeHaus is a YouTube client that runs without a Google account. You search, subscribe and watch in a layout that copies YouTube's own, while subscriptions, watch history, playlists and the home feed's recommendations stay on your Mac. The app talks to YouTube directly, through the same JSON interface YouTube's apps use, and to GitHub to check for updates.

Playback goes through a bundled copy of mpv with hardware decoding, at up to 4K or 8K depending on what the Mac can decode. Captions can be translated, playback resumes where you stopped, and the usual keyboard shortcuts work.

- Subscriptions come from each channel's public feed and can be grouped into tabs. You can import them from Google Takeout, NewPipe, FreeTube, Invidious or OPML.
- Videos download for offline viewing in the quality you pick, kept in YouTube's own file format.
- Comments open in a side panel while the video keeps playing.
- Calm mode and separate focus switches hide view counts, Shorts, comments or the home feed.

An optional TubeHaus server, run with Docker on your own hardware, shares one library across the Mac app, phones, TVs and a web version. Without one, the app works on its own. The project is not affiliated with YouTube or Google, and the developer warns that copies of the repository under other names have shipped malware.

The Mac app comes as separate Apple silicon and Intel downloads. They are ad-hoc signed and not notarized, so the first launch needs Open Anyway in Privacy & Security. FreeTube takes a similar approach on the desktop; TubeHaus adds the optional server sync and recommendations worked out on the device.
