---
name: "Pinpast"
summary: "Draws a map of your travels from the geotags in your Apple Photos library: trips, countries, a heat map and a photo replay."
category: "Media"
tags:
  - photos
  - maps
  - travel
  - geotagging
  - timeline
  - local-first
repository: "https://github.com/qwq-qwq/Pinpast"
website: "https://pinpast.perek.rest"
license: "MIT"
licenseUrl: "https://github.com/qwq-qwq/Pinpast/blob/main/LICENSE"
download: "https://github.com/qwq-qwq/Pinpast/releases/latest"
freeDownload: true
macos: "15"
arch: both
notarized: true
featured: false
added: "2026-12-25"
verified: "2026-12-25"
icon: ./assets/icon.png
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Pinpast replaying one day of a trip: a trail of photo points on the map, a clock with the local time and the current photo."
    source: "https://github.com/qwq-qwq/Pinpast/blob/fca787946494270573bd705d50d83ee814f14283/web/html/screenshots/trip-replay.jpg"
    credit: "Pinpast contributors"
sources:
  - "https://github.com/qwq-qwq/Pinpast"
  - "https://github.com/qwq-qwq/Pinpast/blob/main/LICENSE"
  - "https://github.com/qwq-qwq/Pinpast/blob/main/README.md"
  - "https://github.com/qwq-qwq/Pinpast/releases/latest"
  - "https://pinpast.perek.rest"
  - "https://pinpast.perek.rest/privacy.html"
assets:
  - path: ./assets/icon.png
    source: "https://github.com/qwq-qwq/Pinpast/blob/main/Pinpast/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png"
    credit: "Pinpast contributors"
    license: "MIT; upstream app icon, trademarks retained"
  - path: ./assets/screenshot.webp
    source: "https://github.com/qwq-qwq/Pinpast/blob/fca787946494270573bd705d50d83ee814f14283/web/html/screenshots/trip-replay.jpg"
    credit: "Pinpast contributors"
    license: "MIT; map imagery by Apple Maps"
---

Pinpast reads the place and date of every geotagged photo in your Apple Photos library and draws where you have been. Press Refresh Data once, and the map fills with your own history, sorted into trips, countries and cities.

- Points are colored by distance from home, which is worked out separately for each year.
- The heat map counts days instead of photos, so a hundred shots from one afternoon weigh the same as one.
- Countries is a scratch map with a counter out of 195 countries, or out of Europe's 44.
- Chronology replays a period photo by photo, with a fading trail, a clock for the local time and a photo panel you can drag and resize.

A timeline under the map selects any period. The sidebar ranks trips, countries, cities and places, and each trip shows its length in days, how far from home it went and the distance traveled, in kilometers or miles. Click a point to see the photo. Double-click the preview to open it in Photos.

The Photos database is readable only with Full Disk Access, so you grant that in System Settings before the first refresh. The README says the app copies the database, reads coordinates, dates and place names from the copy, deletes the copy and never writes to the library. The developer says the only network traffic is Apple Maps tiles and the update check, with no account and no analytics. Previews appear only for the System Photo Library, though a library in another folder or on an external disk can still be mapped.

Trips without photos can be added by hand in a JSON file.

The disk image is notarized, holds a build for Apple silicon and Intel, and needs macOS 15 or later. Updates arrive inside the app.
