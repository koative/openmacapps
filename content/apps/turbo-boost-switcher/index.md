---
name: "Turbo Boost Switcher"
summary: "Turns Turbo Boost on or off on Intel Macs to lower heat, fan noise and power use."
category: "Utilities"
tags:
  - cpu
  - temperature
  - battery
  - menu-bar
repository: https://github.com/rugarciap/Turbo-Boost-Switcher
website: https://tbswitcher.rugarciap.com
license: "GPL-2.0-or-later"
licenseUrl: https://github.com/rugarciap/Turbo-Boost-Switcher/blob/master/LICENSE
download: https://tbswitcher.rugarciap.com
arch: intel
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/rugarciap/Turbo-Boost-Switcher
  - https://github.com/rugarciap/Turbo-Boost-Switcher/blob/master/LICENSE
  - https://tbswitcher.rugarciap.com
  - https://formulae.brew.sh/cask/turbo-boost-switcher
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/rugarciap/Turbo-Boost-Switcher/master/Turbo%20Boost%20Disabler/TurboBoostSwitcher.icns
    credit: "Rubén García Pérez"
    license: "GPL-2.0 repository asset; app name and icon retained by the author"
---

To keep an Intel Mac cooler and quieter under load, Turbo Boost Switcher disables or re-enables Turbo Boost from the menu bar. It works by installing a precompiled 32-bit or 64-bit kernel extension that updates the processor MSR register, trading peak single-core clock speed for lower temperatures.

- Shows current Turbo Boost status in the menu bar and toggles it manually
- Auto-disables Turbo Boost on launch and restores it on exit
- Reads CPU temperature, load, and fan speed with configurable refresh intervals
- Plots charts of temperature, fan speed, load, and clock frequency against Turbo Boost state
- Launches at login with English and Spanish interfaces, plus beta translations in several other languages

Only Intel Macs with Turbo Boost qualify. The README lists support from macOS 10.6 up to macOS Tahoe. Because it loads a kernel extension, it asks for your administrator password when toggling. On macOS High Sierra and later, you must approve the extension once in System Preferences under Security & Privacy.

Move the unzipped app to another folder before opening it on macOS Sierra or later to avoid App Translocation. The developer also sells a separate paid Pro edition that uses a daemon to skip password prompts and adds automatic modes. You can also run the free binary with sudo or build the source yourself in Xcode.
