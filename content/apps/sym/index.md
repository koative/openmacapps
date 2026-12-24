---
name: "SYM"
summary: "Symbolicates Apple crash reports by matching dSYM files on your Mac, in Xcode archives, or via a custom download script."
category: "Developer tools"
tags:
  - debugging
  - ios
  - xcode
repository: https://github.com/zqqf16/SYM
website: https://github.com/zqqf16/SYM
license: "MIT"
licenseUrl: https://github.com/zqqf16/SYM/blob/master/LICENSE
download: https://github.com/zqqf16/SYM/releases/latest
macos: "13"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/zqqf16/SYM
  - https://github.com/zqqf16/SYM/blob/master/LICENSE
  - https://github.com/zqqf16/SYM/releases/latest
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/zqqf16/SYM/master/SYM/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: "zqqf16"
    license: "MIT repository asset; name and icon retained by zqqf16"
---

Open a classic `.crash` file, an IPS log, or related JSON crash report to turn hex stack traces into readable lines, or paste raw log text straight into the editor. You can search the output with Command-F and undo symbolication with Command-Z. SYM looks for matching dSYM files on your Mac, including inside Xcode Archives, and you can import missing symbols manually.

If your symbols live on a server, you can configure a custom download script and folder in Settings. Connecting an iOS device lets you pull crash logs off the phone and browse an app's sandbox. Settings also covers font, highlight color, line numbers, a summary bar, and online updates for the bundled hardware model name list.

SYM requires macOS 13 or later and is MIT licensed. The newest prebuilt release on GitHub is signed with a developer certificate, but it dates from November 2022 even though repository commits continued into August 2026. If you want newer changes, you need to build the app yourself with Xcode and Command Line Tools.
