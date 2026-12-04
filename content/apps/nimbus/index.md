---
name: "Nimbus"
summary: "Plays SoundCloud in a Mac window with gapless playback, a reorderable queue, waveform comments and Chromecast or AirPlay output."
category: "Media"
tags:
  - music
  - music-player
  - streaming
  - audio
repository: "https://github.com/Dearonski/Nimbus"
website: "https://github.com/Dearonski/Nimbus"
license: "MIT"
licenseUrl: "https://github.com/Dearonski/Nimbus/blob/main/LICENSE"
download: "https://github.com/Dearonski/Nimbus/releases/latest"
macos: "26"
arch: apple-silicon
notarized: false
freeDownload: true
homebrew: "dearonski/tap/nimbus"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Dearonski/Nimbus"
  - "https://github.com/Dearonski/Nimbus/blob/main/LICENSE"
  - "https://github.com/Dearonski/Nimbus/releases/tag/v1.3.0"
  - "https://github.com/dearonski/homebrew-tap/blob/main/Casks/nimbus.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Dearonski/Nimbus/releases/download/v1.3.0/Nimbus-1.3.0.dmg
    credit: Nimbus contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Nimbus is an unofficial SoundCloud client that signs in to your account in a web view and then plays everything in a Mac-style window. Your feed, likes, playlists and history load as in the browser, and what you play lands in your SoundCloud history.

Playback runs on two decks, with the next track loaded early, so the switch between tracks takes milliseconds instead of a pause. The queue takes drag and drop.

- The waveform shows listener comments at the second they were written, and you can post, like, repost and follow from the app.
- Speed runs from 0.5x to 2x, keeping the pitch or letting it shift as in sped-up edits.
- Output goes to Chromecast, where SoundCloud's receiver streams the track, or to AirPlay.
- A full-screen view spins the track's record, which you can drag to scrub.
- SoundCloud links open in the app, and Now Playing and the media keys work.

You can create, edit and reorder your own playlists. Go+ and region-locked tracks are marked and skipped, as on the website. Nimbus talks to the same internal API the site uses with your own session, and the developer says it is meant for personal use under SoundCloud's terms.

It needs macOS 26 or later on Apple silicon. Version 1.3.0 is signed but not notarized, so the first launch needs Open Anyway in Privacy and Security. A Homebrew tap from the developer installs it too.
