---
name: ScrollSwitch
summary: Turns Natural Scrolling off when you plug in a USB mouse, and on again when you unplug it.
category: Utilities
tags:
  - scrolling
  - mouse
  - trackpad
  - menu-bar
repository: https://github.com/JimmyPecmo/ScrollSwitch
website: https://github.com/JimmyPecmo/ScrollSwitch
license: CC0-1.0
licenseUrl: https://github.com/JimmyPecmo/ScrollSwitch/blob/main/LICENSE
download: https://github.com/JimmyPecmo/ScrollSwitch/releases/latest
freeDownload: true
macos: '13'
arch: both
notarized: false
featured: false
added: '2027-01-02'
verified: '2027-01-02'
sources:
  - https://github.com/JimmyPecmo/ScrollSwitch
  - https://github.com/JimmyPecmo/ScrollSwitch/blob/7eac1c4889df668ecb537024a96776155984becf/README.md
  - https://github.com/JimmyPecmo/ScrollSwitch/blob/main/LICENSE
  - https://github.com/JimmyPecmo/ScrollSwitch/releases/tag/v0.2.0
assets:
  - path: ./assets/icon.png
    source: https://github.com/JimmyPecmo/ScrollSwitch/blob/7eac1c4889df668ecb537024a96776155984becf/Assets/AppIcon.svg
    credit: JimmyPecmo
    license: CC0-1.0; upstream app icon rendered from SVG to PNG, trademarks retained
icon: ./assets/icon.png
---

macOS has one scroll direction for the trackpad and the mouse. If you like Natural Scrolling on one and not on the other, you end up in System Settings every time. ScrollSwitch changes the setting when a USB mouse or its receiver is plugged in, and back when you unplug the last one.

The menu bar shows the current direction with an arrow. You can also set it by hand there and return to Automatic later.

It goes by what is plugged in, which has a few effects:

- Bluetooth mice are not detected.
- Turning a wireless mouse off changes nothing while its receiver stays in the Mac.
- A keyboard receiver that also reports a mouse can trigger the switch. Uncheck it in the menu to ignore it.
- With a mouse connected, the trackpad scrolls in the mouse's direction too.

The app reads the list of USB devices and not your input, so it needs neither Accessibility nor Input Monitoring. It changes the direction through an undocumented macOS function. If an update removes that function, the app shows a warning instead.

If you quit, the last direction stays. The developer reports one confirmed test, with a Logitech M185 on macOS 27.0.1. ScrollSwitch is built for macOS 13 or later on Apple silicon and Intel. It is not notarized, so macOS blocks the first launch.
