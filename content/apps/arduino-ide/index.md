---
name: "Arduino IDE"
summary: "The official editor for writing Arduino sketches, compiling them and uploading them to boards, with a serial monitor and debugger."
category: "Developer tools"
tags:
  - ide
  - electronics
  - embedded
  - microcontrollers
  - cross-platform
repository: https://github.com/arduino/arduino-ide
website: https://www.arduino.cc/en/software
license: "AGPL-3.0"
licenseUrl: https://github.com/arduino/arduino-ide/blob/main/LICENSE.txt
download: https://www.arduino.cc/en/software
arch: both
homebrew: "arduino-ide"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/arduino/arduino-ide
  - https://github.com/arduino/arduino-ide/blob/main/LICENSE.txt
  - https://github.com/arduino/arduino-ide/releases
  - https://www.arduino.cc/en/software
assets:
  - path: ./assets/icon.png
    source: https://github.com/arduino/arduino-ide/blob/main/electron-app/resources/icon.icns
    credit: "Arduino"
    license: "Arduino name and logo are trademarks of Arduino; not covered by the AGPL-3.0 code license"
---

Write a sketch, pick your board and port, and upload code directly to Arduino or compatible microcontroller boards. The Arduino team built this rewrite on Theia and Electron, aiming to preserve the same interface and user experience as the previous major version.

Compilation and uploading run in the background through an arduino-cli daemon. The old Java editor shares no code with this app and lives in a separate repository if you still need it.

- It includes autocompletion and code navigation for editing sketches.
- Board and library managers install support for extra hardware and code libraries.
- A built-in debugger works with boards that support one.
- Serial Monitor and plotter display board output, and in Serial Monitor select-all and copy grab the full output as plain text.

Stable releases come as separate macOS downloads for Apple silicon and Intel Macs, and nightly builds are also available. Signing in to sync sketches with Arduino Cloud is optional. The app and its executables use the AGPL-3.0 license, with third-party code under compatible licenses including GPLv2, MIT, and BSD-3.
