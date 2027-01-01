---
name: iPhoneRemote
summary: Controls an iPhone with the Mac's keyboard and mouse, and can show its screen in a window.
category: Utilities
tags:
  - iphone
  - remote-control
  - bluetooth
  - airplay
repository: https://github.com/JimmyPecmo/iPhoneRemote
website: https://github.com/JimmyPecmo/iPhoneRemote
license: CC0-1.0
licenseUrl: https://github.com/JimmyPecmo/iPhoneRemote/blob/main/LICENSE
download: https://github.com/JimmyPecmo/iPhoneRemote/releases/latest
freeDownload: true
macos: '14'
arch: apple-silicon
notarized: false
featured: false
added: '2027-01-02'
verified: '2027-01-02'
sources:
  - https://github.com/JimmyPecmo/iPhoneRemote
  - https://github.com/JimmyPecmo/iPhoneRemote/blob/ad3bb6186ba146aa72af93cf3885d4bbcdbda6da/README.md
  - https://github.com/JimmyPecmo/iPhoneRemote/blob/ad3bb6186ba146aa72af93cf3885d4bbcdbda6da/THIRD_PARTY.md
  - https://github.com/JimmyPecmo/iPhoneRemote/blob/main/LICENSE
  - https://github.com/JimmyPecmo/iPhoneRemote/releases/tag/v1.1.1
---

Type a message on your iPhone with the Mac's keyboard, or move its pointer with the trackpad. To the phone, the Mac looks like a Bluetooth keyboard and mouse, so nothing has to be installed there.

Seeing the phone's screen is optional. Start Screen Mirroring on the iPhone, choose the Mac and enter the password it shows. The picture then appears in a window you can resize or keep on top. Click inside it to take control, and press Option-Esc to get your Mac's pointer back.

Setup takes a few steps on the phone:

- Turn on AssistiveTouch, which provides the pointer.
- Connect the Mac under its Bluetooth devices.
- For the picture, keep both devices on the same network. Guest Wi-Fi often blocks this.

The pointer moves like a mouse, so not every touch gesture has an equivalent. Delay and picture quality depend on the network.

Everything stays between the two devices, with no account or cloud service. The app does not ask for Accessibility or Screen Recording.

Its own code is in the public domain under CC0. The mirroring part is UxPlay, a separate program under GPL-3.0 that comes inside the app as a prebuilt copy. iPhoneRemote needs macOS 14 or later on Apple silicon. It is not notarized, so macOS blocks the first launch.
