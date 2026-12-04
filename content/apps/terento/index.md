---
name: "Terento"
summary: "Installs free OpenStreetMap-based maps on Garmin watches and Edge bike computers connected to the Mac by USB."
category: "Utilities"
tags:
  - maps
  - fitness
  - garmin
repository: https://github.com/VooZ2/terento
website: https://terento.app
license: "GPL-3.0-or-later"
licenseUrl: https://github.com/VooZ2/terento/blob/main/LICENSE
download: https://github.com/VooZ2/terento/releases/latest
macos: "13"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources: ["https://github.com/VooZ2/terento", "https://github.com/VooZ2/terento/blob/main/LICENSE", "https://github.com/VooZ2/terento/blob/main/README.md", "https://github.com/VooZ2/terento/releases/tag/v1.3.0-build50", "https://terento.app/download/", "https://apps.apple.com/app/apple-store/id6828556832"]
assets:
  - path: ./assets/icon.png
    source: https://github.com/VooZ2/terento/blob/main/app/Terento/Assets.xcassets/AppIcon.appiconset/AppIcon-512.png
    credit: Terento contributors
    license: GPL-3.0-or-later; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Terento puts community maps on a Garmin watch or Edge bike computer. Plug the device into the Mac with a USB data cable, search for a country or region, pick a map style and Terento downloads it from the provider, copies it over and checks the transfer.

The catalog draws on free map projects built from OpenStreetMap data: Freizeitkarte, OpenTopoMap, MapRando, BBBike, OSMapaPL and, since 1.3.0, OpenFietsMap for cycling in the Netherlands, Belgium and the rest of Europe. You can also import a compatible .img map file of your own.

Before an install it checks the free space on the device, and before every install it checks online that the exact Garmin model can take maps. Installed maps are listed by provider, with updates and removal. Garmin's own maps and files Terento does not recognise are left alone, and removing a third-party map it did not install needs a separate confirmation.

A comparison page on the project's website draws the same place in each map style, so you can choose contour lines and trail detail before downloading. A web installer covers Linux through Chrome-based browsers, but its server code is not in this repository.

The 1.3.0 release is for Apple silicon only and needs macOS 13 or later. It is signed and notarized, checks for its own updates, and is also listed on the Mac App Store, where updates arrive separately.
