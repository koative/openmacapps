---
name: "ATV Remote"
summary: "A menu bar remote for Apple TV that maps the Siri Remote's buttons to your keyboard."
category: "Utilities"
tags:
  - remote-control
  - media-controls
  - menu-bar
  - keyboard-shortcuts
repository: https://github.com/bsharper/atv-desktop-remote
website: https://github.com/bsharper/atv-desktop-remote
license: "MIT"
licenseUrl: https://github.com/bsharper/atv-desktop-remote/blob/main/LICENSE
download: https://github.com/bsharper/atv-desktop-remote/releases
arch: both
homebrew: "atv-remote"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/bsharper/atv-desktop-remote
  - https://github.com/bsharper/atv-desktop-remote/blob/main/LICENSE
  - https://github.com/bsharper/atv-desktop-remote/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/bsharper/atv-desktop-remote/main/build/icon.png
    credit: "Brian Harper"
    license: "MIT; upstream project asset, trademarks retained"
---

Press Command-Shift-R from anywhere, or click the small remote icon in your menu bar, to open an Apple TV remote. While it is open, your keyboard drives the buttons: Return or Enter selects, and Delete acts as Menu. Press Option to see which keys map to which controls. Hold buttons to send long presses.

Keyboard shortcuts for the remote only work while the window is open, not in the background. On first launch, ATV Remote requires pairing with an Apple TV. You can pair more than one. If you do not want a global shortcut, you can save an empty hotkey configuration.

You can install ATV Remote through Homebrew with `brew install atv-remote`, or download builds for Apple silicon and Intel Macs, and Windows builds and local Ubuntu support are also available. Built on pyatv, the MIT-licensed app is packaged with `electron-builder` from Node dependencies. The developer describes it as pieced together from earlier projects for daily personal use.
