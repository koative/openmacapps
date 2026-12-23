---
name: "GeoPeek"
summary: "Previews GeoJSON, KML, KMZ and GPX files on a map, in its own window or with the Space bar in Finder."
category: "Utilities"
tags:
  - "quick-look"
  - "maps"
  - "previews"
  - "finder"
repository: "https://github.com/serifsadi/geopeek"
website: "https://geopeek.app"
license: "MIT"
licenseUrl: "https://github.com/serifsadi/geopeek/blob/main/LICENSE"
download: "https://github.com/serifsadi/geopeek/releases/latest"
freeDownload: true
macos: "15"
arch: "both"
notarized: true
homebrew: "serifsadi/geopeek/geopeek"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/serifsadi/geopeek"
  - "https://geopeek.app"
  - "https://github.com/serifsadi/geopeek/blob/main/README.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/serifsadi/geopeek/releases/download/v1.0.0/GeoPeek-1.0.0.dmg
    credit: Serif Sadi
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Press Space on a GeoJSON, KML, KMZ or GPX file in Finder and GeoPeek draws it on a map in the Quick Look window. A GPS track or a boundary file then looks like what it is, where Finder would otherwise show plain text or a blank icon.

Opening the file in the app gives you more to do. Click a shape to read its properties, or switch to a table that lists every feature with its attributes. The map button in a table row zooms to that feature. A small panel counts features, geometry types and vertices. GeoJSON text can also be pasted with ⌘V, which saves a step when it comes from an API response.

GeoPeek only shows files. It has no editing, no measuring and no conversion to another format, so changes still call for a program like QGIS.

- JSON without map data opens as colored, read-only text.
- That text view cuts off files larger than 5 MB and says so.
- If the preview does not show up, open the app once and enable it under Quick Look in System Settings.

Your files are read on the Mac and not uploaded. The background map is another matter: its tiles come from OpenFreeMap, so that server can tell which area you are looking at. Without a connection the shapes appear on an empty background.

The build on GitHub is free, universal and notarized, and Homebrew installs the same one. A copy in the Mac App Store costs money and exists to support the project. macOS 15 or later is required.
