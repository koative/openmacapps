---
name: "macMTP"
summary: "Native macOS app for moving files between a Mac and an Android phone over USB, in a dual-pane window."
category: "Utilities"
tags:
  - android
  - file-transfer
  - usb
alternativeTo:
  - android-file-transfer
repository: "https://github.com/kalabhaftu/MacMTP"
website: "https://mac-mtp.vercel.app"
license: "MIT"
licenseUrl: "https://github.com/kalabhaftu/MacMTP/blob/main/LICENSE"
download: "https://github.com/kalabhaftu/MacMTP/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-11-06"
sources:
  - "https://github.com/kalabhaftu/MacMTP"
  - "https://github.com/kalabhaftu/MacMTP/blob/main/LICENSE"
  - "https://github.com/kalabhaftu/MacMTP/releases"
  - "https://mac-mtp.vercel.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/kalabhaftu/MacMTP/releases/download/v1.7.11/macMTP-1.7.11-mac-arm64.dmg
    credit: macMTP contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

macMTP shows your Mac's folders beside an Android phone's storage, connected over USB in File Transfer (MTP) mode. You can drag files in either direction, cut, copy and paste between the panes, choose internal storage or an SD card, and decide how conflicts are handled, for example by skipping files of the same size. It suits people who want a native replacement for Google's Android File Transfer.

Requires macOS 14.0 or later, on Apple silicon or Intel, with the phone set to File Transfer mode. Releases come as DMGs for Apple silicon, Intel and universal Macs. The app is not notarized: the README says Apple notarization is not claimed or attempted without Apple credentials, so first launch needs approval in System Settings. Crash and error reporting is on by default and can be turned off in Preferences; the README says reports redact local paths. Copying between two phone storages is not supported, and dragging phone files straight to Finder is not implemented.
