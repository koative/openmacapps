---
name: "Gklets"
summary: "Shows the output of shell commands, or an image, as small widgets on the desktop."
category: "Utilities"
tags:
  - widgets
  - desktop
  - customization
  - shell
  - scripting
  - menu-bar
alternativeTo:
  - rainmeter
repository: "https://github.com/monsterminister/gklets"
website: "https://monsterminister.github.io/gklets/"
license: "MIT"
licenseUrl: "https://github.com/monsterminister/gklets/blob/main/LICENSE"
download: "https://github.com/monsterminister/gklets/releases/latest"
freeDownload: true
macos: "14"
arch: apple-silicon
notarized: true
homebrew: "monsterminister/tap/gklets"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/monsterminister/gklets"
  - "https://github.com/monsterminister/gklets/blob/main/LICENSE"
  - "https://github.com/monsterminister/gklets/releases/tag/v1.0.1"
  - "https://monsterminister.github.io/gklets/"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/monsterminister/gklets/releases/download/v1.0.1/Gklets-1.0.1.dmg"
    credit: "Martin Schenk"
    license: "MIT; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Give Gklets a shell command and an interval, and the output stays on your desktop, between the wallpaper and the icons, refreshed as often as you chose. It picks up the idea of GeekTool, whose widgets were called geeklets. The first launch puts up a clock with the weather, a calendar and a panel of system details.

To add one, choose New Gklet and start from a template or a command of your own, which you can test in the dialog. Templates include a world clock, disk space, battery, a countdown and a picture of the Earth. Colors set by your script are kept, and single lines can have their own size.

- Widgets are tied to a corner, an edge or the center, so they stay put when you change displays.
- Control-Option-Command-Space brings them all in front of your windows for two seconds.
- A click can run another command, such as opening Calendar.
- A command that hangs is stopped after a time limit.

Settings live in one JSON file that allows comments, and your comments survive when the app saves. Moving, resizing and aligning can be done with the mouse in edit mode, but fonts, colors and most other options mean editing that file.

Rainmeter does something similar on Windows with a large library of ready-made skins. Gklets has no skins or web views and expects you to be at ease with shell scripts. Commands run with your own user rights, so treat a script from someone else with care.

Version 1.0.1 is notarized and needs macOS 14 or later on Apple silicon. The interface is in English and German.
