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

Open a JSON document, and VisualJSON lays it out with indentation, so nested objects and arrays are easier to follow. The README calls it a simple viewer, so do not expect to edit the document.

The app is old. Its last GitHub release, version 1.6.0, is from December 2013, and the repository has not changed since April 2016. Nothing says that it was tested on a current version of macOS.

The README names the Mac App Store as the main way to get it. The file on GitHub is a `.pkg` installer whose signing certificate has expired, and Apple has not notarized it. macOS blocks it until you allow it in System Settings.

You can also build the app from source with Xcode and CocoaPods. Expect to fix a few things first, given the age of the project.

For a file you only want to glance at, a browser such as Firefox shows formatted JSON without another app.
