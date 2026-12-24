---
name: "Creality Print"
summary: "Creality's open-source FDM slicer with printer profiles, calibration tools and Klipper support, derived from OrcaSlicer."
category: "Design"
tags:
  - 3d-printing
  - slicer
  - calibration
repository: https://github.com/CrealityOfficial/CrealityPrint
website: https://www.creality.com/pages/download-software
license: "AGPL-3.0"
licenseUrl: https://github.com/CrealityOfficial/CrealityPrint/blob/master/LICENSE.txt
download: https://github.com/CrealityOfficial/CrealityPrint/releases/latest
arch: both
homebrew: "creality-print"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/CrealityOfficial/CrealityPrint
  - https://github.com/CrealityOfficial/CrealityPrint/blob/master/LICENSE.txt
  - https://github.com/CrealityOfficial/CrealityPrint/releases/latest
  - https://www.creality.com/pages/download-software
assets:
  - path: ./assets/icon.png
    source: https://github.com/CrealityOfficial/CrealityPrint/blob/master/resources/Icon.icns
    credit: "Creality"
    license: "AGPL-3.0 repository asset; Creality trademarks retained"
---

Slice 3D models from the desktop. You can also automate FDM print jobs from the command line with the --slice flag. You can slice all plates or a single plate, load printer and filament presets from JSON files, and save G-code and debug logs to a chosen folder.

Creality Print includes automatic calibrations for printers, a sandwich inner-outer-inner wall mode, and polyhole conversion, while for Klipper firmware, the README recommends adding object exclusion and arc support to printer.cfg. The latest release also merges time-based pre-purging with filament-change purging in a single prime tower on SPARK i8 to avoid oversized towers.

Forked from OrcaSlicer, which descends from Bambu Studio, PrusaSlicer, and Slic3r, the app also incorporates SuperSlicer features under the AGPL-3.0 license. An optional networking plugin for Bambu Lab printers relies on non-free libraries from Bambu Lab.

Separate Mac builds are published for Apple silicon and Intel processors. Pull-request test builds trigger Gatekeeper on first launch. They need approval in System Settings or removal of the quarantine flag. Compiling from source on macOS requires Xcode, CMake, git, gettext, libtool, automake, autoconf, and texinfo before running build_release_macos.sh.
