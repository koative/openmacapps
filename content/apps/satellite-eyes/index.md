---
name: "Satellite Eyes"
summary: "Sets your desktop wallpaper to the satellite or map view of your current location from the menu bar."
category: "Utilities"
tags:
  - wallpaper
  - menu-bar
  - desktop
repository: https://github.com/tomtaylor/satellite-eyes
website: https://satelliteeyes.tomtaylor.co.uk
license: "Apache-2.0"
licenseUrl: https://github.com/tomtaylor/satellite-eyes/blob/main/LICENSE
download: https://satelliteeyes.tomtaylor.co.uk
macos: "13"
freeDownload: true
homebrew: "satellite-eyes"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/tomtaylor/satellite-eyes
  - https://github.com/tomtaylor/satellite-eyes/blob/main/LICENSE
  - https://satelliteeyes.tomtaylor.co.uk
  - https://github.com/tomtaylor/satellite-eyes/releases
  - https://formulae.brew.sh/cask/satellite-eyes
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/tomtaylor/satellite-eyes/main/SatelliteEyes/icon.icns
    credit: "Tom Taylor; icon by James Bridle"
    license: "Apache-2.0 repository asset; trademarks retained"
---

Turn your desktop background into an overhead satellite or map view of your location. Satellite Eyes updates the wallpaper automatically from the menu bar next to the clock. With Interesting Sights, you can tick any combination of airports, World Heritage Sites, solar farms, and salt ponds and mines.

The app requires macOS 13.0 or later and asks macOS for your location, with a prompt explaining why it needs access. It does not offer controls for configuring each Space independently; the README lists that and more map styles as open for contributions.

Download the zip archive from GitHub releases, or grab the app from the project website. Satellite Eyes is written in Swift and listed under the Apache-2.0 license. To build from source, open `SatelliteEyes.xcodeproj` in Xcode. SwiftPM resolves dependencies automatically, though you may need your own team and certificates.
