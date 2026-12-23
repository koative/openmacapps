---
name: "Ploq"
summary: "A MuseScore Studio fork where several people edit the same score at once, with live cursors and selections."
category: "Media"
tags:
  - music
  - notation
  - composition
  - collaboration
alternativeTo:
  - guitar-pro
repository: "https://github.com/specialith/ploq-app"
website: "https://ploq.app"
license: "GPL-3.0"
licenseUrl: "https://github.com/specialith/ploq-app/blob/main/LICENSE.txt"
download: "https://github.com/specialith/ploq-app/releases/latest"
macos: "10.15"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-28"
verified: "2026-11-28"
sources:
  - "https://github.com/specialith/ploq-app"
  - "https://github.com/specialith/ploq-app/blob/main/LICENSE.txt"
  - "https://github.com/specialith/ploq-app/releases/tag/v1.0.9"
  - "https://ploq.app"
  - "https://github.com/specialith/ploq-server"
  - "https://github.com/koative/openmacapps/issues/91"
assets:
  - path: ./assets/icon.png
    source: https://github.com/specialith/ploq-app/releases/download/v1.0.9/Ploq-1.0.9.dmg
    credit: Ploq, LLC
    license: GPL-3.0 (app); Ploq name and logo are trademarks of Ploq, LLC
icon: ./assets/icon.png
---

Ploq is a fork of MuseScore Studio 4.7.7 that adds live collaboration. Open a score, press Share and send the link. Everyone who joins sees the others' edits within a moment, along with each person's cursor and selected notes, labelled with their name.

Anyone can edit any part of the score at the same time. When two people change the same measure at once, the later change wins, and Ploq tells the person whose change was replaced. Notation and playback otherwise work as they do in MuseScore Studio. Guitar Pro centres on tablature with practice tools such as a tuner and a metronome; Ploq opens its files and writes tablature, and puts shared editing first. On first launch Ploq copies your MuseScore preferences, shortcuts, palettes, workspaces and plugins, and it leaves your MuseScore files unchanged.

Sharing needs an account on a sync server. The developer's hosted server at ploq.app is free for up to 5 shared scores and costs $5 a month for up to 100. The server is open source under the AGPL, and you can run your own copy for free on a Cloudflare account. Ploq is not affiliated with Muse Group, and Muse Sounds are not included.

Version 1.0.9 is a universal app for Apple silicon and Intel that needs macOS 10.15 or later. It is signed with a Developer ID and notarized.
