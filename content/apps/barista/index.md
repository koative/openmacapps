---
name: "Barista"
summary: "Small menu bar switch for macOS caffeinate that keeps the Mac or display awake."
category: "Utilities"
tags:
  - sleep
  - menu-bar
  - caffeinate
alternativeTo:
  - amphetamine
repository: "https://github.com/ClementTsang/Barista"
website: "https://github.com/ClementTsang/Barista"
license: "Apache-2.0"
licenseUrl: "https://github.com/ClementTsang/Barista/blob/main/LICENSE"
download: "https://github.com/ClementTsang/Barista/releases/latest"
macos: "13.6"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/ClementTsang/Barista"
  - "https://github.com/ClementTsang/Barista/blob/main/LICENSE"
  - "https://github.com/ClementTsang/Barista/releases/latest"
---

Flip a menu bar toggle to keep your Mac or its display awake without opening Terminal. Barista wraps Apple's built-in `caffeinate` command behind a slider labeled Enable Barista. The tray icon fades when disabled so you can check its state quickly.

The main limit is coverage: Barista does not yet expose every `caffeinate` option. For full details on what the underlying command supports, run `man caffeinate` in Terminal.

You can turn on Enable on Startup to activate sleep prevention automatically whenever the app launches, then pick which `caffeinate` capabilities to turn on. If you are considering Amphetamine, Barista is an Apache-2.0 open-source wrapper around macOS's built-in `caffeinate` tool.

Barista runs on macOS 13.6 or later on both Apple silicon and Intel Macs. It ships as a DMG on GitHub. Apple has not notarized the build. Allow the first launch in System Settings, under Privacy & Security.
