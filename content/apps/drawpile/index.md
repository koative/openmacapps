---
name: "Drawpile"
summary: "Paints and animates on a shared canvas with a pen tablet, alone or with other people drawing at the same time."
category: "Design"
tags:
  - drawing
  - painting
  - animation
  - collaboration
  - cross-platform
alternativeTo:
  - clip-studio-paint
  - procreate
repository: "https://github.com/drawpile/Drawpile"
website: "https://drawpile.net/"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/drawpile/Drawpile/blob/main/LICENSE.txt"
download: "https://drawpile.net/download/"
macos: "12"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/drawpile/Drawpile"
  - "https://github.com/drawpile/Drawpile/blob/main/LICENSE.txt"
  - "https://github.com/drawpile/Drawpile/releases/tag/2.3.1"
  - "https://drawpile.net/"
  - "https://drawpile.net/download/"
  - "https://docs.drawpile.net/help/common/hosting"
  - "https://www.clipstudio.net/en/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/drawpile/Drawpile/releases/download/2.3.1/Drawpile-2.3.1-arm64.dmg
    credit: Drawpile contributors
    license: GPL-3.0-or-later; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Drawpile puts a canvas in front of you and a pressure-sensitive pen in your hand, and lets other people draw on the same canvas at the same moment. You can paint alone, open a file or fill the canvas first, and then choose Session > Host to invite others. Guests join through a public Drawpile server, a community server or one you run yourself.

- Brushes include Drawpile's own engine and MyPaint brushes, with a brush history that restores deleted presets.
- A stabilizer smooths strokes and speeds up as you draw faster.
- Clipping groups, masks and alpha lock keep shading inside the shapes below.
- An animation timeline with key frames exports video and sprite sheets.
- File > Make Timelapse turns the drawing history into a video.

Projects saved in the dppr format recover after a crash and can play back how a picture was made. The disk image also carries the dedicated server and command-line tools.

Clip Studio Paint, from Celsys, adds comic page tools, 3D model import and multi-page projects for manga and webtoons. Drawpile leaves those out and centres on one live canvas that several people can paint on.

Separate disk images for Apple silicon and Intel need macOS 12 or later, and an extra Intel build based on Qt 5 covers macOS 10.13 to 11. The Apple silicon app is ad-hoc signed and the Intel ones are unsigned, so macOS warns on first launch; the download page links instructions for opening it anyway.
