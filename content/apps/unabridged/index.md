---
name: "Unabridged"
summary: "Plays and downloads the Audible books you own, with chapters, a mini player and an on-device read-along transcript."
category: "Media"
tags:
  - "audio-player"
  - "streaming"
  - "offline"
  - "transcription"
  - "reading"
repository: "https://github.com/hk-vk/unabridged"
website: "https://unabridged.hari.works"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/hk-vk/unabridged/blob/main/LICENSE-MIT"
download: "https://github.com/hk-vk/unabridged/releases/latest"
freeDownload: true
macos: "14"
arch: "apple-silicon"
notarized: false
homebrew: "hk-vk/tap/unabridged"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/hk-vk/unabridged"
  - "https://unabridged.hari.works"
assets:
  - path: ./assets/icon.png
    source: https://github.com/hk-vk/unabridged/releases/download/v0.4.0/Unabridged-0.4.0.zip
    credit: hk-vk
    license: MIT OR Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Unabridged signs in to your Audible account and puts your whole audiobook library in a Mac window, ready to stream or download. Playback picks up where your phone left off, and your place syncs back. On a Mac, Audible's own app is its iPhone and iPad version.

The player is arranged around chapters. Speed runs from 0.75 to 2.5 times normal, and there are bookmarks, a sleep timer and a small player that floats above other windows.

- Read along transcribes the narration on your Mac and follows it line by line. Click a line to jump there.
- macOS 26 uses Apple's speech recognition for this. Older systems, and languages Apple does not cover, download a Whisper model of 265 or 575 MB.
- MP3, M4B, M4A, AAC, WAV, FLAC and AIFF files can be added too, with no Audible account.

Sign-in happens on Amazon's page in your browser. The app then asks for permission to control the browser, so it can read the address of that one tab and finish the login. Downloads are unlocked with your own account's keys, and only books you have bought will play. Audible and Amazon have nothing to do with the project, so a change on their side could break it.

If a file you add has no cover, its title and author go to Open Library and Google Books. The developer says there are no analytics.

The build is for Apple silicon with macOS 14 or later. It is signed with a self-made certificate and not notarized, so the first launch needs Open Anyway in Privacy & Security.
