---
name: "Mac.apk"
summary: "Runs Android apps on Apple silicon Macs as ordinary Mac processes, without an emulator or a virtual machine."
category: "Utilities"
tags:
  - android
  - games
  - apple-silicon
alternativeTo: ["bluestacks"]
repository: "https://github.com/kksimp/Mac.apk"
website: "https://projects.voltare.us/macapk"
license: "AGPL-3.0"
licenseUrl: "https://github.com/kksimp/Mac.apk/blob/main/LICENSE"
download: "https://github.com/kksimp/Mac.apk/releases/latest"
macos: "26.4"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/kksimp/Mac.apk"
  - "https://github.com/kksimp/Mac.apk/blob/main/LICENSE"
  - "https://github.com/kksimp/Mac.apk/releases/tag/v1.0.2404"
  - "https://github.com/kksimp/Mac.apk/blob/main/COMPATIBILITY.md"
  - "https://github.com/kksimp/Mac.apk/blob/main/COMMERCIAL.md"
  - "https://projects.voltare.us/macapk"
  - "https://www.bluestacks.com/mac"
assets:
  - path: ./assets/icon.png
    source: https://github.com/kksimp/Mac.apk/releases/download/v1.0.2404/macapk.dmg
    credit: Voltare (Mac.apk project)
    license: "Mac.apk logo; not covered by the AGPL-3.0 code license, see TRADEMARKS.md; official app icon used unmodified"
icon: ./assets/icon.png
---

Mac.apk installs an Android app as a Mac app. You double-click an APK, APKM, XAPK, APKS or APKX file, or drag it onto the Mac.apk window, and the app appears in the Dock with its own window. A back button sits next to the window's traffic lights, and the app follows the Mac between light and dark mode.

No Android system boots in the background. Mac.apk reimplements the Android application framework on macOS, with a loader for arm64 code, a shim for Android's C library and a recompiler for 32-bit ARM code. Apps then run as normal processes and draw through the Mac's GPU.

The first launch of each app is slow, up to a minute for a large one, while Mac.apk prepares it. Later launches are quick. App data lives in Application Support, so use Uninstall in the Mac.apk window rather than the Trash to remove it.

BlueStacks Air plays Android games inside its own Android player. Mac.apk has no Android system underneath at all, which also means an app has no phone-style sandbox around it. Each one runs with your user account's file access, so install only APKs you trust.

The project calls itself an alpha. Of 78 apps tested by hand, 57 work fully, 14 partly and 7 not yet. It needs an Apple silicon Mac with macOS 26.4 or later, and the disk image is notarized. The code is under the AGPL, and a separate commercial license is offered to companies.
