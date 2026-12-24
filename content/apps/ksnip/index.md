---
name: "ksnip"
summary: "A cross-platform screenshot tool that captures an area or a whole screen and opens it in a full annotation editor."
category: "Utilities"
tags:
  - screenshots
  - annotation
  - cross-platform
  - screenshot-tool
alternativeTo:
  - snagit
  - sharex
  - lightshot
  - gyazo
repository: https://github.com/ksnip/ksnip
website: https://github.com/ksnip/ksnip
license: "GPL-3.0"
licenseUrl: https://github.com/ksnip/ksnip/blob/master/LICENSE.txt
download: https://github.com/ksnip/ksnip/releases
freeDownload: true
homebrew: "ksnip"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/ksnip/ksnip
  - https://github.com/ksnip/ksnip/blob/master/LICENSE.txt
  - https://github.com/ksnip/ksnip/releases
  - https://formulae.brew.sh/cask/ksnip
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/ksnip/ksnip/master/icons/ksnip.icns
    credit: "Damir Porobic and ksnip contributors"
    license: "GPL-3.0 (repository license); upstream project asset"
---

Capture a custom rectangle, the last selected region, the current screen, or all monitors at once, with an optional delay, in a Qt-based, GPL-3.0 open-source alternative to Snagit. Captures open in a tabbed annotation editor. You can also load existing images from disk, drag them in, or paste from the clipboard.

Mark up screenshots with pens, markers, shapes, text, custom stickers, blur, pixelation, cropping, slice cuts, effects, and watermarks. Pin captures in frameless windows on top of other apps, print them, or save them as PDF or PS.

- Upload screenshots to Imgur or over FTP in anonymous or user mode, or upload through custom scripts.
- Capture and save from the command line using wildcards for date, time, and zero-padded counters.
- Run user-defined actions for taking screenshots and post-processing.
- Build from source with CMake, Qt5 or Qt6, kImageAnnotator, and kColorPicker, or install via Homebrew cask.

On macOS, active window capture, window-under-cursor capture, global hotkeys, and the OCR plugin are unavailable. Known macOS issues include a frozen snipping background, focus loss on the second activation, and a cursor that is always captured. The last stable release is from March 2023. The solo maintainer is seeking co-maintainers.
