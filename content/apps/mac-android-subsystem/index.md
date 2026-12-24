---
name: "Mac Android Subsystem"
summary: "Runs Android apps on Apple silicon Macs in a LineageOS virtual machine, each app in its own Mac window with a Dock icon."
category: "Utilities"
tags:
  - android
  - virtualization
  - menu-bar
  - apple-silicon
alternativeTo: ["bluestacks"]
repository: https://github.com/harkhowalia-1/MacSubsystemForAndroid
website: https://harkhowalia-1.github.io/MacSubsystemForAndroid/
license: "GPL-3.0-or-later"
licenseUrl: https://github.com/harkhowalia-1/MacSubsystemForAndroid/blob/main/LICENSE
download: https://github.com/harkhowalia-1/MacSubsystemForAndroid/releases
macos: "15"
arch: apple-silicon
freeDownload: true
featured: false
added: '2026-10-29'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/harkhowalia-1/MacSubsystemForAndroid
  - https://github.com/harkhowalia-1/MacSubsystemForAndroid/blob/main/LICENSE
  - https://github.com/harkhowalia-1/MacSubsystemForAndroid/releases
  - https://github.com/harkhowalia-1/MacSubsystemForAndroid/blob/main/docs/ARCHITECTURE.md
  - https://harkhowalia-1.github.io/MacSubsystemForAndroid/
  - https://harkhowalia-1.github.io/MacSubsystemForAndroid/guide.html
assets:
  - path: ./assets/icon.png
    source: https://github.com/harkhowalia-1/MacSubsystemForAndroid/releases/download/v0.3.4/MacAndroidSubsystem.dmg
    credit: "Mac Android Subsystem contributors; Android robot by Google"
    license: "GPL-3.0-or-later project asset; the Android robot is reproduced or modified from work by Google under CC BY 3.0"
---

Double-click an APK and Mac Android Subsystem installs the app and opens it in its own window, with its own Dock icon and a place in Launchpad and Spotlight. Android (LineageOS) runs in a QEMU virtual machine on Apple's Hypervisor framework. A menu bar item starts and stops it.

- Android notifications appear in Notification Center.
- The clipboard is shared in both directions, and game controllers that macOS supports work in games.
- Privacy settings switch camera, microphone, location and other permissions per app.
- Four performance modes trade speed against battery and memory use.
- Always Ready keeps Android running from login so apps open quickly.

BlueStacks users should know there is no Google Play here. Apps come from F-Droid or from APK, APKS, APKM and XAPK files. Apps that depend on Google Play services, or that are built only for Intel Android devices, will not run.

First launch downloads about 1.5 GB of Android. Plan on roughly 8 GB of disk, and Android takes up to a quarter of your memory, capped at 6 GB by default. The developer says no account is needed and nothing leaves your Mac.

Uninstalling from the app deletes Android along with any files saved inside it, so copy those out first. It requires Apple silicon and macOS 15 or later. The project calls itself an early pre-release, and it is free under GPL-3.0-or-later.
