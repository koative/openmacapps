---
name: "Fannic"
summary: "Sets Mac fan speeds from temperature curves you draw, or holds a fixed speed for a set time from the menu bar."
category: "Utilities"
tags:
  - fan-control
  - temperature
  - hardware
  - menu-bar
alternativeTo:
  - macs-fan-control
repository: https://github.com/HanryYu/Fannic
website: https://github.com/HanryYu/Fannic
license: "GPL-3.0"
licenseUrl: https://github.com/HanryYu/Fannic/blob/main/LICENSE
download: https://github.com/HanryYu/Fannic/releases/latest
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: hanryyu/tap/fannic
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/HanryYu/Fannic
  - https://github.com/HanryYu/Fannic/blob/main/LICENSE
  - https://github.com/HanryYu/Fannic/releases/tag/v1.0.1
  - https://github.com/HanryYu/Fannic/blob/main/docs/hardware.md
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/HanryYu/Fannic/releases/download/v1.0.1/Fannic-1.0.1-arm64.dmg
    credit: Fannic contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Fannic lets you decide how fast a Mac's fans spin at each temperature. You drag points on a curve, or type them into a table, and nothing changes until you apply the result.

- Several curves can be saved, duplicated and shared as JSON files.
- A fixed speed can be held for 5, 15, 30 or 60 minutes, or until you stop it.
- The menu bar can show the temperature, the fan speed or only an icon.

Reading temperatures and speeds works right away. Controlling the fans needs a helper that runs as root, which you approve once in the settings.

Macs Fan Control lets you pick any sensor as the source for a rule. Fannic uses the highest reading from the processor and draws a full curve from it. The app says plainly that this is not the figure Apple uses for its own fan control.

Safety takes up much of the design. Speeds stay within the range the fans report, and control goes back to macOS when you quit, when the Mac sleeps, when readings stop, or when the chip gets too hot. The settings it writes are undocumented by Apple, however, so behavior can differ between models and may change with a macOS update.

It is no use on a Mac without fans, such as a MacBook Air. The code supports Intel, but the version 1.0.1 download is for Apple silicon only. It needs macOS 14 or later and is notarized. The one network connection is an update check that you can turn off.
