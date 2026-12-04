---
name: "Inquiline"
summary: "Installs Android apps from APK files as separate Mac apps, each with its own window, Dock icon and notifications."
category: "Utilities"
tags:
  - android
  - emulation
  - virtualization
  - games
  - menu-bar
alternativeTo: ["bluestacks"]
repository: "https://github.com/inquiline-app/inquiline"
website: "https://inquiline-app.github.io/inquiline/"
license: "Apache-2.0"
licenseUrl: "https://github.com/inquiline-app/inquiline/blob/main/LICENSE"
download: "https://github.com/inquiline-app/inquiline/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "inquiline-app/tap/inquiline"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/inquiline-app/inquiline"
  - "https://github.com/inquiline-app/inquiline/blob/main/LICENSE"
  - "https://github.com/inquiline-app/inquiline/releases/tag/v0.10.1"
  - "https://github.com/inquiline-app/homebrew-tap"
  - "https://www.bluestacks.com/mac"
assets:
  - path: ./assets/icon.png
    source: https://github.com/inquiline-app/inquiline/blob/main/Resources/AppIcon.icns
    credit: Inquiline contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Inquiline runs Android apps on an Apple silicon Mac, each in a window of its own with a Dock icon, a Spotlight entry and alerts in Notification Center. Double-click an APK, or an XAPK, APKM or APKS bundle, and a few seconds later the app sits in your Applications folder under Inquiline Apps.

Behind those windows, Android 15 runs in a small virtual machine built on Apple's Virtualization framework. Arm apps run without translation and draw through Metal, so games get Vulkan 1.3 and OpenGL ES 3.2 on the Mac's GPU.

- Keyboard controls put keys, a WASD stick and mouse aim onto touch-only games, and a recorded combo replays on one key.
- A QR code turns your phone into a remote, or moves the app's window and sound onto the phone.
- A per-app slider blocks ads with the uBlock Origin and AdGuard lists.
- Android's storage is a plain Android folder in your home folder, so Finder sees every photo and download.
- Widgets sit live on the desktop.

Google Play is not included. You add it yourself from a MindTheGapps package, and Play Store apps and Gemini work after that.

BlueStacks Air is a closed player built around mobile games. Inquiline instead turns every Android app into a separate Mac app that you open, quit and delete like any other. It needs macOS 14 or later, an M1 or newer chip and 8 GB of memory, with 16 GB suggested for large games. Version 0.10.1 is the first release with a Developer ID signature and Apple's notarization. The app itself lives in the menu bar and checks GitHub for updates once a day.
