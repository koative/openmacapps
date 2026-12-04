---
name: "EXIF Hound"
summary: "Reads the EXIF metadata in your photos, plots their GPS locations on a map, and exports the results as CSV or JSON."
category: "Media"
tags:
  - metadata
  - photography
  - maps
  - privacy
  - cross-platform
repository: https://github.com/minimallyexceptional/exif-hound
website: https://github.com/minimallyexceptional/exif-hound
license: "MIT"
licenseUrl: https://github.com/minimallyexceptional/exif-hound/blob/main/LICENSE
download: https://github.com/minimallyexceptional/exif-hound/releases/latest
macos: "10.13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources: ["https://github.com/minimallyexceptional/exif-hound", "https://github.com/minimallyexceptional/exif-hound/blob/main/LICENSE", "https://github.com/minimallyexceptional/exif-hound/blob/main/README.md", "https://github.com/minimallyexceptional/exif-hound/releases/tag/v2.7.0", "https://github.com/minimallyexceptional/exif-hound/blob/main/docs/updater.md"]
assets:
  - path: ./assets/icon.png
    source: https://github.com/minimallyexceptional/exif-hound/blob/main/apps/exif-hound-desktop/src-tauri/icons/512x512.png
    credit: EXIF Hound contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

EXIF Hound opens a batch of photos and lays out what their metadata says: camera, lens, settings, timestamps and GPS position. Import images, then browse each file's full EXIF record, compare images, or switch to a list view that reads like a spreadsheet across everything you loaded.

Photos with GPS tags appear as points on a Leaflet map, with clusters and the route between shots. Map tiles come from OpenStreetMap by default, and settings offer other built-in styles or a custom tile server. Imported images can be grouped into investigations, and KML files can be brought in alongside them.

- Metadata exports to CSV or JSON.
- Parsing runs in a background worker, so large sets do not freeze the window.
- Place names are optional and off by default; turning them on sends coordinates to OpenStreetMap's Nominatim service.

The developer says the app goes online only for map tiles, place names and update checks, and that images and metadata stay on the Mac. Updates arrive through a signed feed inside the app.

The project has shipped releases since 2025 and also builds for Windows and Linux. The 2.7.0 Mac disk image is for Apple silicon only and declares macOS 10.13 or later. It is ad-hoc signed and not notarized, so the first launch needs Open Anyway in Privacy & Security.
