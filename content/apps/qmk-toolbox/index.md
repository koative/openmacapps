---
name: "QMK Toolbox"
summary: "Flashes QMK and other firmware onto custom keyboards, detecting boards in bootloader mode and showing their debug console."
category: "Utilities"
tags:
  - keyboard
  - firmware
  - flashing
  - usb
  - native
repository: https://github.com/qmk/qmk_toolbox
website: https://qmk.fm/toolbox
license: "MIT"
licenseUrl: https://github.com/qmk/qmk_toolbox/blob/master/LICENSE.md
download: https://github.com/qmk/qmk_toolbox/releases
arch: both
macos: "13"
homebrew: "qmk-toolbox"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/qmk/qmk_toolbox
  - https://github.com/qmk/qmk_toolbox/blob/master/LICENSE.md
  - https://github.com/qmk/qmk_toolbox#installation
  - https://github.com/qmk/qmk_toolbox/releases
assets:
  - path: ./assets/icon.png
    source: https://github.com/qmk/qmk_toolbox/blob/master/macos/QMK%20Toolbox/Assets.xcassets/AppIcon.appiconset/icon-256x256.png
    credit: "QMK"
    license: "MIT; upstream project asset, trademarks retained"
---

Put a custom keyboard into bootloader mode, choose a compiled firmware file, and QMK Toolbox detects the board and writes the firmware. Turn on Auto-Flash if you want it to flash immediately whenever a supported board appears.

The app bundles its command-line flashing tools, so you do not have to install them separately. It also includes light and dark themes under Tools > Theme, following the system theme by default.

- Handles DFU bootloaders (ARM including AT32, Atmel/LUFA/QMK, RISC-V, and WB32), Atmel SAM-BA, BootloadHID, Caterina, HalfKay, and LUFA Mass Storage.
- Flashes Raspberry Pi RP2040 and RP2350 boards through picotool and recognizes .uf2 files for UF2 mass storage bootloaders.
- Includes AVRISP, USBasp, and USBTiny ISP programmers.
- Shows HID debug console output on usage page 0xFF31 and usage 0x0074 when a keyboard enables CONSOLE_ENABLE in rules.mk.

QMK Toolbox requires macOS 13 (Ventura) or later and runs natively on Apple silicon and Intel without Rosetta. The older .pkg installer is gone, and settings from 0.3.x, including Auto-Flash, selected MCU, and recent files, do not carry over.
