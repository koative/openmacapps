---
name: Raspberry Pi Imager
summary: Downloads an operating system for your Raspberry Pi, writes it to an SD card or USB drive and sets up Wi-Fi and SSH.
category: Utilities
tags:
  - disk-images
  - usb
  - raspberry-pi
  - cross-platform
repository: https://github.com/raspberrypi/rpi-imager
website: https://www.raspberrypi.com/software/
license: Apache-2.0
licenseUrl: https://github.com/raspberrypi/rpi-imager/blob/main/license.txt
download: https://github.com/raspberrypi/rpi-imager/releases/latest
homebrew: raspberry-pi-imager
freeDownload: true
macos: '14.4'
arch: both
notarized: true
featured: false
added: '2026-12-25'
verified: '2026-12-25'
sources:
  - https://github.com/raspberrypi/rpi-imager
  - https://github.com/raspberrypi/rpi-imager/blob/main/README.md
  - https://github.com/raspberrypi/rpi-imager/blob/main/license.txt
  - https://github.com/raspberrypi/rpi-imager/releases/tag/v2.1.0
  - https://github.com/raspberrypi/documentation/blob/master/documentation/asciidoc/computers/getting-started/install.adoc
assets:
  - path: ./assets/device.png
    source: https://github.com/raspberrypi/rpi-imager/blob/main/screenshot.png
    credit: Raspberry Pi Ltd
    license: Apache-2.0
  - path: ./assets/icon.png
    source: https://github.com/raspberrypi/rpi-imager/blob/main/src/icons/AppIcon-compiled.icns
    credit: Raspberry Pi Ltd
    license: Apache-2.0 repository asset; Raspberry Pi name and logo are trademarks of Raspberry Pi Ltd
screenshots:
  - src: ./assets/device.png
    alt: The first step of Raspberry Pi Imager, shown on Linux, with a list of Raspberry Pi models to choose from.
    source: https://github.com/raspberrypi/rpi-imager/blob/main/screenshot.png
    credit: Raspberry Pi Ltd
icon: ./assets/icon.png
---

Choose your Raspberry Pi model, an operating system and a storage device, and Raspberry Pi Imager downloads the system, writes it and checks the result. The recommended system for your model is at the top of the list, and an image file of your own works too.

Before it writes, you can fill in the settings the Pi will need on its first start:

- A hostname, your language and region, and a username with a password.
- Your Wi-Fi network, including networks that accept only WPA3.
- SSH or Raspberry Pi Connect, so you can reach a Pi that has no screen or keyboard.

If you skip that step, Raspberry Pi OS asks for the same things after it boots.

Writing erases everything on the card or drive. System drives stay out of the list while "Exclude system drives" is on, and if you choose one anyway, you have to type its name first. Since version 2.1, macOS asks for Touch ID or your password before each write and names the drive. A small helper does the writing, so macOS may ask you to approve it in Login Items and to allow Full Disk Access.

By default the app sends statistics to Raspberry Pi: the system you picked, the app's version, and your Mac's macOS version, processor type and language. You can turn this off under App Options.

balenaEtcher writes any image to a drive exactly as it is. Imager adds the catalog of systems and the first-start settings, both made for the Raspberry Pi.

It needs macOS 14.4 or later and runs on Apple silicon and Intel. The app is notarized.
