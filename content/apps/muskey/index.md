---
name: "Muskey"
summary: "Finds the key of any song playing on your Mac, then changes key, tempo or instruments as it plays."
category: "Media"
tags:
  - music-player
  - music
  - audio
  - lyrics
  - menu-bar
  - yt-dlp
repository: "https://github.com/FuzzyIdeas/Muskey"
website: "https://lowtechguys.com/muskey"
license: "AGPL-3.0"
licenseUrl: "https://github.com/FuzzyIdeas/Muskey/blob/main/LICENSE"
download: "https://github.com/FuzzyIdeas/Muskey/releases/latest"
freeDownload: true
macos: "26"
arch: apple-silicon
notarized: true
homebrew: "fuzzyideas/tap/muskey"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/FuzzyIdeas/Muskey"
  - "https://github.com/FuzzyIdeas/Muskey/blob/main/LICENSE"
  - "https://github.com/FuzzyIdeas/Muskey/releases/tag/v2.4.0"
  - "https://github.com/FuzzyIdeas/Muskey/blob/main/DEVELOPMENT.md"
  - "https://lowtechguys.com/muskey"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/FuzzyIdeas/Muskey/releases/download/v2.4.0/Muskey-2.4.0.dmg"
    credit: "The low-tech guys"
    license: "AGPL-3.0; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Press Control-Command-M while a song plays in Spotify, Apple Music or a browser, and Muskey names its key after a few seconds. Click another key and the music shifts to it as it plays. You can also mute the drums, the bass or the vocals, or solo one instrument to practice along.

Songs opened from a file or a link give you more control:

- change the tempo without changing the pitch
- loop a section picked on the waveform
- write out the guitar, bass or piano part as tab, sheet music or a piano roll
- show lyrics word by word, with chords above them and a full-screen karaoke view
- save the song with its new key, tempo and instruments

It is also a player for the albums in your Music folder, with a tag editor and a mini player. A page on your phone can act as a remote, and a separate iPhone and iPad app syncs with the Mac.

Changing the sound of other apps needs the permission to record system audio. The models that separate instruments and transcribe notes are downloaded from Settings and then run on the Mac. Links are fetched with yt-dlp, and Muskey can save whole playlists from YouTube or Spotify links, so whether you may keep a given song is for you to judge.

Crash and hang reports go to Sentry with an identifier made from the Mac's serial number. They are on until you turn off Send error reports in Settings.

Version 2.4.0 needs macOS 26 on Apple silicon and is notarized.
