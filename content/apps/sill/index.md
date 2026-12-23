---
name: "Sill"
summary: "Streams one Mac window, or the whole desktop, to an iPhone or iPad and sends touch, Pencil and keyboard input back."
category: "Utilities"
tags: ["remote-desktop", "screen-sharing", "ipad", "iphone", "menu-bar"]
alternativeTo:
  - splashtop
  - chrome-remote-desktop
repository: "https://github.com/Saffsanity/sill"
website: "https://getsill.app"
license: "Apache-2.0"
licenseUrl: "https://github.com/Saffsanity/sill/blob/main/LICENSE"
download: "https://github.com/Saffsanity/sill/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
homebrew: "saffsanity/sill/sill"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Saffsanity/sill"
  - "https://github.com/Saffsanity/sill/blob/main/LICENSE"
  - "https://github.com/Saffsanity/sill/releases/tag/v0.6.2"
  - "https://getsill.app"
  - "https://apps.apple.com/app/id6816359860"
  - "https://github.com/Saffsanity/homebrew-sill"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Saffsanity/sill/releases/download/v0.6.2/Sill.dmg
    credit: Sill contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Sill puts a window from your Mac on an iPhone or iPad and lets you work it there with touch, a trackpad, a keyboard or Apple Pencil. You pick the window, or the whole desktop, from a bar of thumbnails on the device, and your taps and keystrokes go back to the Mac as clicks and typing.

The Mac half sits in the menu bar. It captures the chosen window with ScreenCaptureKit, encodes it as HEVC on the Mac's hardware encoder and sends it over TLS straight to the Sill app on the device. There is no account and no relay server. Devices connect on the same network, over a USB cable, over peer-to-peer Wi-Fi when there is no shared network, or through your own VPN such as Tailscale when you are away. Splashtop asks for a subscription to reach a Mac from outside the home network; Sill leaves that link to your VPN.

- Three-finger swipes and pinches trigger Mission Control, App Exposé and Spaces through the Mac's own shortcuts.
- A virtual display sized for the device keeps the streamed window updating while other windows cover it.
- Text copied on the Mac can be pasted on the device, and the reverse, up to 256 KB of text at a time.
- The Mac's sound plays on the device too, as a beta feature that is on by default.

Sill shows one window or the desktop at a time, and the Mac has to stay awake with Sill open. It asks for Screen Recording and Accessibility permission, plus Local Network on macOS 15 and later.

Sill for Mac needs macOS 14 or later and ships as a Universal build for Apple silicon and Intel, signed with a Developer ID and notarized. The iPhone and iPad app is free on the App Store and needs iOS 17 or iPadOS 17.
