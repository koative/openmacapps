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

Play Old School RuneScape through a free, open-source client built around plugins. Alongside the base client, RuneLite offers GPU rendering, overlays, loot tracking, and a plugin hub. Its repository separates code into `cache` for reading and writing cache files and data, `runelite-api` for client interfaces, and `runelite-client` for the game client itself.

This repository publishes no prebuilt macOS download or GitHub release. To run RuneLite from these sources, open the folder in an IDE as a Gradle project and start the `RuneLite` class inside `runelite-client`.

Documentation lives on the RuneLite Wiki, which also hosts the Developer Guide for anyone contributing changes. The codebase uses the BSD-2-Clause license; check individual file headers to confirm licensing on specific files. For questions or help, use the `#runelite` IRC channel on `irc.rizon.net` or the project Discord server.
