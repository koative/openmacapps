---
name: "Vidimus"
summary: "Plays YouTube in Mac windows and tabs, with subscriptions, playlists, live streams and subtitles."
category: "Media"
tags:
  - "youtube"
  - "video"
  - "video-player"
  - "streaming"
repository: "https://github.com/geragarazagh/vidimus"
website: "https://geragaraza.com/apps/vidimus/"
license: "MIT"
licenseUrl: "https://github.com/geragarazagh/vidimus/blob/main/LICENSE"
download: "https://github.com/geragarazagh/vidimus/releases/latest"
freeDownload: true
macos: "27"
arch: "apple-silicon"
notarized: true
homebrew: "geragarazagh/tap/vidimus"
featured: false
added: "2026-12-30"
verified: "2026-12-30"
screenshots: []
sources:
  - "https://github.com/geragarazagh/vidimus"
  - "https://github.com/geragarazagh/vidimus/releases/tag/v0.1"
  - "https://geragaraza.com/apps/vidimus/"
  - "https://github.com/geragarazagh/vidimus/blob/main/AGENTS.md"
  - "https://github.com/geragarazagh/vidimus/blob/main/skills/vidimus/SKILL.md"
  - "https://github.com/geragarazagh/vidimus/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/geragarazagh/vidimus/releases/latest/download/Vidimus.dmg", "credit": "Vidimus contributors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Vidimus opens YouTube in windows of its own instead of a browser page. The sidebar holds your subscriptions and playlists, a video opens in a tab, and a second one can sit in another tab or window. Nothing starts to play until you press play.

Around a video you find what the site has:

- Chapters, comments and the description, with working links.
- Subtitles, which macOS can translate.
- The chat beside a live stream.
- Likes and changes to playlists, with undo.

Your subscriptions and playlists come from a Google account, and several accounts can be signed in at the same time. The sign-in goes through a page from Google, and the session is kept in the Keychain. Browsing and playback are drawn in SwiftUI; the web player of YouTube appears only for videos that cannot be played otherwise.

`vidimus-cli` searches, opens links and controls playback from Terminal. It also saves the description, transcript and comments of a video as a Markdown file.

Because the app relies on interfaces that YouTube does not document, a change on their side can break a feature until an update arrives. Vidimus is unofficial and has no ties to Google.

Version 0.1 needs an Apple silicon Mac with macOS 27, and the build is signed and notarized.
