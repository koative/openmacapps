---
name: "ZevLink"
summary: "Links an Android phone to the Mac over the local network for clipboard sync, notifications, call controls and AirPlay mirroring."
category: "Utilities"
tags:
  - android
  - clipboard
  - notifications
  - sync
  - menu-bar
  - local-first
repository: "https://github.com/Gagan-Zeus/ZevLink"
website: "https://github.com/Gagan-Zeus/ZevLink"
license: "MIT"
licenseUrl: "https://github.com/Gagan-Zeus/ZevLink/blob/main/LICENSE"
download: "https://github.com/Gagan-Zeus/ZevLink/releases/latest"
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Gagan-Zeus/ZevLink"
  - "https://github.com/Gagan-Zeus/ZevLink/blob/main/LICENSE"
  - "https://github.com/Gagan-Zeus/ZevLink/releases/tag/v4.0.3"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Gagan-Zeus/ZevLink/releases/download/v4.0.3/ZevLink.dmg
    credit: ZevLink contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

ZevLink gives an Android phone some of the links an iPhone has with a Mac. You install the Mac app and the Android app, scan a QR code from the Mac's settings, and the two talk directly over the same Wi-Fi network or the phone's hotspot. Nothing passes through a cloud relay, and there is no account.

Once paired, the phone and the Mac share these:

- Clipboard text from Android to the Mac, and text and images from the Mac to Android.
- Android notifications shown as macOS notifications.
- Incoming calls you accept, reject, silence or end from the Mac.
- The phone's battery level in the menu bar, and the Mac's status in an Android notification.
- Android screen and audio sent to the Mac over AirPlay, or audio to other AirPlay receivers.

Bonjour finds the devices again after a network change. Mirroring needs AirPlay Receiver turned on in the Mac's settings. On the phone, automatic clipboard sync needs the Accessibility permission, and screen or audio capture needs Android 10 or later.

The Mac app needs macOS 14 or later. Version 4.0.3 is an Apple silicon build, ad-hoc signed and not notarized, so the first launch has to be allowed in System Settings.
