---
name: "VisualJSON"
summary: "Small macOS viewer that pretty-prints JSON documents so they are easier to read and scan."
category: "Developer tools"
tags:
  - developer-utilities
  - visualization
  - previews
repository: "https://github.com/youknowone/VisualJSON"
website: "https://github.com/youknowone/VisualJSON"
license: "BSD-2-Clause"
licenseUrl: "https://github.com/youknowone/VisualJSON/blob/master/LICENSE"
download: "https://github.com/youknowone/VisualJSON/releases"
notarized: false
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/youknowone/VisualJSON"
  - "https://github.com/youknowone/VisualJSON/blob/master/LICENSE"
  - "https://github.com/youknowone/VisualJSON/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/youknowone/VisualJSON/master/VisualJSON/Icon.iconset/icon_512x512%402x.png"
    credit: "Jeong YunWon"
    license: "BSD-2-Clause; upstream app icon, trademarks retained"
maintenance: unmaintained
maintenanceNote: "No release since December 2013 and no commit since April 2016, checked 2026-11-06."
---

VisualJSON presents JSON documents as a pretty-printed view on the Mac. Its README points you to the Mac App Store as the main download, or to a GitHub downloads page for previews.

The repository has not received a push since April 2016, and its last GitHub release is a `.pkg` installer from December 2013. The project is not archived on GitHub, but the README calls it a viewer for Mac OS X and no release since 2013 is documented as tested on current macOS. The download is not notarized, so macOS blocks the first launch until you allow it in System Settings.

To build from source instead, clone the repository, initialize its git submodules, run `pod install`, and open `VisualJSON.xcworkspace`.

Reporting issues requires a GitHub account on the repository issue tracker. The README also lists a help wiki and an IRC channel on Freenode, which requires an IRC client such as XChat Azure.
