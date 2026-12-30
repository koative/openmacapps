---
name: "Canticum"
summary: "Plays YouTube Music in a Mac window with playlists, albums, lyrics and a queue you can rearrange."
category: "Media"
tags:
  - "youtube"
  - "music"
  - "music-player"
  - "streaming"
  - "lyrics"
repository: "https://github.com/geragarazagh/canticum"
website: "https://geragaraza.com/apps/canticum/"
license: "MIT"
licenseUrl: "https://github.com/geragarazagh/canticum/blob/main/LICENSE"
download: "https://github.com/geragarazagh/canticum/releases/latest"
freeDownload: true
macos: "27"
arch: "apple-silicon"
notarized: true
homebrew: "geragarazagh/tap/canticum"
featured: false
added: "2026-12-30"
verified: "2026-12-30"
screenshots: []
sources:
  - "https://github.com/geragarazagh/canticum"
  - "https://github.com/geragarazagh/canticum/releases/tag/v0.1"
  - "https://geragaraza.com/apps/canticum/"
  - "https://github.com/geragarazagh/canticum/blob/main/AGENTS.md"
  - "https://github.com/geragarazagh/canticum/blob/main/skills/canticum/SKILL.md"
  - "https://github.com/geragarazagh/canticum/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/geragarazagh/canticum/releases/latest/download/Canticum.dmg", "credit": "Canticum contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Canticum is a window for the YouTube Music library you already have. Sign in with a Google account and your playlists, albums and liked songs appear in a sidebar and tables, the way Mac music apps usually show them. You can edit playlists there, and a change can be undone.

Shuffle deals songs like a deck of cards. None comes up twice until the whole list has been heard, even if you quit in between. The silence at the ends of songs is skipped, so one follows the next without a gap.

- Lyrics, a full-screen view and a small player are included.
- Search covers your library first, then the whole of YouTube Music.
- Under a playlist you see the songs that YouTube Music suggests for it.

An optional journal counts what you listen to and shows it by day, month or year. It is off until you turn it on with `canticum-cli log on`, and it stays on the Mac. The same tool controls playback and the queue from Terminal.

A Google account is required. The session is kept in the Keychain. Canticum depends on interfaces that YouTube does not document, so a change on their side can break something until the next update. It is unofficial and has no ties to Google.

Version 0.1 needs an Apple silicon Mac with macOS 27, and the build is signed and notarized.
