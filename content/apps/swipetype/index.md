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

Draw a pattern across the keys of your keyboard, as you would on a phone, and swipeType suggests the five words that fit it best. Start the next pattern or press Return to accept the first word, or press a number to pick another one. Spaces are added for you, and Backspace undoes a word.

The engine behind it is written in Rust. It compares your path with the stored path of every candidate word, using a method called dynamic time warping. Words with a different first or last letter are skipped early, which keeps it fast with a dictionary of more than 300,000 words.

The same engine runs in a web page, and developers can reuse it in their own projects under the MIT license.

The Mac app needs macOS 13 or later and runs on Apple silicon only. The DMG is signed ad hoc and not notarized, so macOS blocks the first launch until you allow it in System Settings. You can also install it with `brew install zimengxiong/tools/swipetype`. The latest release, v0.1.4, dates from February 2026.
