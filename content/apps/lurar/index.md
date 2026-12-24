---
name: "Lurar"
summary: "A menu bar parametric equalizer that applies headphone EQ presets to all Mac audio without installing an audio driver."
category: "Media"
tags:
  - audio
  - equalizer
  - menu-bar
  - headphones
alternativeTo:
  - equalizer-apo
repository: https://github.com/lsjoberg/lurar
website: https://lurar.app
license: "MIT"
licenseUrl: https://github.com/lsjoberg/lurar/blob/main/LICENSE
download: https://lurar.app
macos: "14.2"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/lsjoberg/lurar
  - https://github.com/lsjoberg/lurar/blob/main/LICENSE
  - https://lurar.app
  - https://github.com/lsjoberg/lurar/releases
  - https://github.com/lsjoberg/homebrew-lurar
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/lsjoberg/lurar/main/Lurar/Resources/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: "Linus Sjöberg"
    license: "MIT; upstream project asset, trademarks retained"
---

Tune your headphones across most Mac apps without installing a virtual audio driver. Lurar captures system audio through Core Audio's Process Tap API, runs it through a 10-band parametric equalizer, and outputs to the device you choose. Lurar ships with a Flat preset. Lurar also browses the AutoEq catalog for headphone measurements. The editor supports live band tweaks, forked copies of built-in presets with a reference curve, and custom presets from scratch.

Apps using exclusive HAL hog mode bypass Core Audio's mixer and cannot be equalized unless you disable exclusive mode. Third-party HAL drivers such as Rogue Amoeba's ARK can also intercept tap data and cause silence. Lurar requires macOS 14.2 or later and Audio Capture permission on first engine start. Even so, it does not trigger the orange microphone indicator.

User presets live in a JSON file under Application Support that Lurar watches and reloads on save. It caches the AutoEq index and hydrated presets locally after fetching them. Lurar fills a similar role to Equalizer APO, running from the Mac menu bar with no virtual driver. Signed, notarized builds come from GitHub releases, the project site, or its Homebrew tap.
