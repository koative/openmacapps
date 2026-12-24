---
name: "swipeType"
summary: "Swipe-typing engine and macOS app that matches swipe paths to words using dynamic time warping."
category: "Utilities"
tags:
  - keyboard
  - writing
  - native
repository: "https://github.com/ZimengXiong/swipeType"
website: "https://swipetype.zimengxiong.com"
license: "MIT"
licenseUrl: "https://github.com/ZimengXiong/swipeType/blob/master/LICENSE"
download: "https://github.com/ZimengXiong/swipeType/releases"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/ZimengXiong/swipeType"
  - "https://github.com/ZimengXiong/swipeType/blob/master/LICENSE"
  - "https://github.com/ZimengXiong/swipeType/releases"
  - "https://swipetype.zimengxiong.com"
---

You can test swipe typing on a QWERTY keyboard or inspect the matching engine behind it inside one repository. The app pairs a Rust library with a Mac app and a web interface, turning a traced path across key coordinates into ranked word predictions.

- Matches each swipe path against pre-computed word coordinates using dynamic time warping to score similarity.
- Constrains alignment to a diagonal Sakoe-Chiba band and keeps two matrix rows in memory to stay fast across dictionaries over 300,000 words.
- Filters candidate words by first and last character before scoring to skip unnecessary comparisons.
- Compiles the Rust engine as a native library, a WebAssembly module for the web interface, or a static library for the Mac app.

The DMG is not notarized, so macOS blocks the first launch until you allow it in System Settings. It uses an MIT license, and you can install it with `brew install zimengxiong/tools/swipetype` or build the DMG yourself with `make mac-dmg`. The repository also lets you build and serve the web interface locally with `make web-build` and `make web-serve`.
