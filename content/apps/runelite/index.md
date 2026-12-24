---
name: "RuneLite"
summary: "Runs Old School RuneScape using a free, open-source, plugin-based client."
category: "Games"
tags:
  - games
  - mmorpg
  - plugins
  - cross-platform
repository: https://github.com/runelite/runelite
website: https://runelite.net
license: "BSD-2-Clause"
licenseUrl: https://github.com/runelite/runelite/blob/master/LICENSE
download: https://runelite.net
arch: both
homebrew: "runelite"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/runelite/runelite
  - https://github.com/runelite/runelite/blob/master/LICENSE
  - https://github.com/runelite/launcher
  - https://github.com/runelite/launcher/blob/master/LICENSE
  - https://github.com/runelite/launcher/releases
  - https://runelite.net
assets:
  - path: ./assets/icon.png
    source: https://github.com/runelite/launcher/blob/master/osx/runelite.icns
    credit: "RuneLite contributors"
    license: "BSD-2-Clause; upstream project asset, trademarks retained"
---

Play Old School RuneScape in a third-party client that adds what the official one leaves out. RuneLite brings GPU rendering for higher frame rates and a longer draw distance, a loot tracker with drop prices, and Discord Rich Presence. Overlays show boosts, timers and enemy health.

Every feature is a plugin you can switch on or off by itself. The Plugin Hub adds more of them, written by the community. You still need an Old School RuneScape account to play.

The Mac app is a small launcher, with separate builds for Apple silicon and Intel. It downloads the client when it starts and keeps it up to date, so the first start needs an internet connection and some patience.

Get the launcher from runelite.net or through the `runelite` Homebrew cask. Imitations of popular game clients exist, and a fake one could take your account, so check the address before you download.

The launcher and the client live in two repositories, both under the BSD-2-Clause license. Guides for players and for plugin authors are on the RuneLite wiki.
