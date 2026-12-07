---
name: mTOKENS
summary: "Shows your Claude Code usage windows and AI service credits in the menu bar, with pace and low balance alerts."
category: Utilities
tags:
  - menu-bar
  - ai
  - claude
  - usage
  - desktop-mac-toolkit
repository: https://github.com/starbudweiser/mTOKENS
website: https://github.com/starbudweiser/mTOKENS
license: MIT
licenseUrl: https://github.com/starbudweiser/mTOKENS/blob/main/LICENSE
download: https://github.com/starbudweiser/mTOKENS/releases
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: '2026-12-07'
verified: '2026-12-07'
sources:
  - https://github.com/starbudweiser/mTOKENS
  - https://github.com/starbudweiser/mTOKENS/blob/main/LICENSE
  - https://github.com/starbudweiser/mTOKENS/releases
  - https://raw.githubusercontent.com/starbudweiser/mTOKENS/main/README.md
assets:
  - path: ./assets/screenshot.png
    source: https://github.com/starbudweiser/mTOKENS/blob/main/docs/screenshot.png
    credit: Starbudweiser
    license: MIT
  - path: ./assets/icon.png
    source: https://github.com/starbudweiser/mTOKENS/blob/main/assets/icon-1024.png
    credit: Starbudweiser
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
screenshots:
  - src: ./assets/screenshot.png
    alt: "The menu bar panel with usage bars next to the credits settings, showing example values."
    source: https://github.com/starbudweiser/mTOKENS/blob/main/docs/screenshot.png
    credit: Starbudweiser
---

mTOKENS keeps AI usage in the menu bar. For Claude Code it shows the five hour and weekly windows, with a tick marking where you would be if you spent evenly, and it can warn you when you run ahead of that pace.

It also tracks credits: ElevenLabs through its API key, and Google AI, HeyGen, Higgsfield, Un.tablo and Jev by reading their usage pages every hour. A desktop card, working hours and low balance alerts are included.

The web balances need wCLAUDE, a separate browser from the same author, signed in to each service. Page layout changes can stop a reading until the app is updated. Claude data comes from Claude Code's sign-in, which has to be current.

The idea comes from Tokens on Track by gnibu. mTOKENS is not affiliated with any of the services it reads. The interface is in English, French, Spanish and Italian. Releases are arm64 builds for macOS 14 or later, notarized.
