---
name: "Tako"
summary: "Runs terminal sessions beside a fixed sidebar, with tiled or floating panes and remote shells that stay alive."
category: "Developer tools"
tags:
  - terminal-emulator
  - terminal
  - ssh
  - tabs
  - plugins
alternativeTo:
  - terminal
repository: https://github.com/alex09x/tako
website: https://takocore.com
license: "MIT"
licenseUrl: https://github.com/alex09x/tako/blob/main/LICENSE
download: https://github.com/alex09x/tako/releases/latest
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: alex09x/apps/tako
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/alex09x/tako
  - https://github.com/alex09x/tako/blob/main/LICENSE
  - https://github.com/alex09x/tako/releases/tag/v0.3.2
  - https://takocore.com
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/alex09x/tako/releases/download/v0.3.2/Tako-0.3.2.dmg
    credit: Tako contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Tako is built around a list of sessions that never leaves the left side of the window. Each session can hold several terminals, tiled in a grid or floating above it, and a minimized one shrinks to a small capsule while its program keeps running.

- Find in All Tabs searches the history of every open terminal and groups the hits under the command that printed them.
- Output from before a restart is brought back and marked with the time it was saved.
- A long command that ends while you are elsewhere marks its tab and can send a notification.
- Panels for Git review, files, SSH hosts, Docker and system load open from the command palette.

Remote work goes further than a plain SSH window. Add a Linux or Mac server and the shells there keep running after you disconnect, then return with their tabs and splits. Tako places a small helper on that server to make this work.

Apple's Terminal is simpler and already on every Mac. Tako adds the session list, floating panes and plugins, and the takoctl command lets scripts open tabs or send input.

You can write plugins as small web pages. Tako asks before it enables one, and a plugin that is allowed to run programs can do anything your user account can.

Version 0.3.2 needs Apple silicon and macOS 14 or later, and it is signed and notarized. The iOS code in the project is for remote sessions only.
