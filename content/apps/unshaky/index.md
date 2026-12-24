---
name: "Unshaky"
summary: "Menu bar utility that ignores repeated key presses from worn MacBook butterfly keyboards."
category: "Utilities"
tags:
  - keyboard
  - customization
  - native
repository: "https://github.com/aahung/Unshaky"
website: "https://unshaky.nestederror.com"
license: "MIT"
licenseUrl: "https://github.com/aahung/Unshaky/blob/master/LICENSE"
maintenance: "unmaintained"
maintenanceNote: "No release since December 2020 and no push since November 2023 (checked November 2026)."
download: "https://github.com/aahung/Unshaky/releases"
arch: both
notarized: true
homebrew: "unshaky"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/aahung/Unshaky"
  - "https://github.com/aahung/Unshaky/blob/master/LICENSE"
  - "https://github.com/aahung/Unshaky/releases"
  - "https://unshaky.nestederror.com"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/aahung/Unshaky/releases/download/v0.7.0/Unshaky_v0.7.0.zip"
    credit: "Unshaky contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

When a worn butterfly keyboard types the same letter twice, Unshaky blocks the extra hit before it reaches your app. It targets the double key press fault on MacBook, MacBook Air 2018, and MacBook Pro 2016 and later models. It discards any hit that arrives within your chosen millisecond limit after the previous accepted press.

Because typing speed varies, open Configure from the menu bar icon to set a delay for each problem key, starting near 40 ms and raising it gradually if characters go missing. Some people settle on 60 ms or 80 ms, though a delay set too high can swallow intentional double letters such as the second p in apple.

- Turns off from the menu bar whenever you need unfiltered typing.
- Offers a Disable statistics setting in the configure window and adjusts the menu bar icon size.
- Starts at login if you add it under Users & Groups in System Preferences.

Grant Accessibility permission during setup; on macOS 10.15.6 and later, you also need Input Monitoring. The README says that on macOS 10.15.6 Unshaky may stop working unless you follow the workaround in issue #166. The project is in maintenance mode. It gets bug fixes only, with no new release since 2020 and a last push in November 2023. The build is notarized, so macOS opens it normally.
