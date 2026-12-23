---
name: "CmdPalm"
summary: "Turns a phone's browser into a trackpad, keyboard, shortcut deck and screen viewer for your Mac, with no phone app or account."
category: "Utilities"
tags:
  - remote-control
  - trackpad
  - keyboard
  - menu-bar
  - screen-mirroring
  - iphone
  - android
alternativeTo:
  - stream-deck
repository: "https://github.com/rahatsagor/CmdPalm"
website: "https://cmdpalm.app"
license: "AGPL-3.0"
licenseUrl: "https://github.com/rahatsagor/CmdPalm/blob/main/LICENSE"
download: "https://github.com/rahatsagor/CmdPalm/releases/latest"
macos: "15"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/rahatsagor/CmdPalm"
  - "https://github.com/rahatsagor/CmdPalm/blob/main/LICENSE"
  - "https://github.com/rahatsagor/CmdPalm/releases/tag/v1.1.0"
  - "https://cmdpalm.app/docs/screen-mirroring/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/rahatsagor/CmdPalm/releases/download/v1.1.0/CmdPalm-1.1.0.dmg
    credit: CmdPalm contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

CmdPalm lives in the Mac's menu bar and shows a QR code. Scan it with an iPhone, iPad or Android phone and the phone's browser becomes a remote for the Mac; add the page to the home screen and it opens like an app. Nothing is installed on the phone, and there is no CmdPalm account.

- The trackpad handles taps, drags, scrolling with momentum, pinch, rotation and three- and four-finger gestures you assign.
- The keyboard shows the Mac's own layout with function and media keys, and custom keyboards hold only the keys you pick, such as arrows for slides.
- The Deck is a grid of buttons for shortcuts, snippets, apps, websites, Shortcuts automations and multi-step sequences, shared by every paired device. Shell commands work once you allow them. Elgato's Stream Deck does the same with a pad of physical keys and has a larger choice of plugins; CmdPalm needs only the phone.
- Voice typing sends what you say to the Mac, where it is recognized on the Mac itself.
- Media keys, volume, display brightness and the keyboard backlight are a tap away.

Screen mirroring is off until you turn it on in settings, grant Screen Recording permission and allow the device. One device can then watch one display at a time over an encrypted WebRTC stream, with the trackpad under the picture.

CmdPalm works on the local network, and through a private VPN such as Tailscale from elsewhere; it runs no relay of its own. It needs an Apple silicon Mac with macOS 15 or later. Version 1.1.0 is not notarized, so the first launch needs Open Anyway in System Settings → Privacy & Security.
