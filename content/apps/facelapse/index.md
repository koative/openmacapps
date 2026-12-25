---
name: Facelapse
summary: Turns the photos you have of someone in Apple Photos into a timelapse video of them growing up.
category: Media
tags:
  - photos
  - video
  - photography
  - timelapse
repository: https://github.com/adamteale/facelapse
website: https://github.com/adamteale/facelapse
license: MIT
licenseUrl: https://github.com/adamteale/facelapse/blob/main/LICENSE
download: https://github.com/adamteale/facelapse/releases/latest
freeDownload: true
macos: '14'
arch: apple-silicon
notarized: false
featured: false
added: '2026-12-25'
verified: '2026-12-25'
sources:
  - https://github.com/adamteale/facelapse
  - https://github.com/adamteale/facelapse/blob/main/README.md
  - https://github.com/adamteale/facelapse/blob/main/LICENSE
  - https://github.com/adamteale/facelapse/releases/tag/v0.1.1
  - https://github.com/adamteale/facelapse/blob/v0.1.1/scripts/Info.plist
assets:
  - path: ./assets/icon.png
    source: https://github.com/adamteale/facelapse/blob/v0.1.1/scripts/AppIcon.icns
    credit: Adam Teale
    license: MIT; upstream app icon, trademarks retained
  - path: ./assets/player.jpg
    source: https://github.com/adamteale/facelapse/blob/main/images/player.jpg
    credit: Adam Teale
    license: MIT
icon: ./assets/icon.png
screenshots:
  - src: ./assets/player.jpg
    alt: The Facelapse player with a drawn character, a strip of the photos in use and controls for pace, photos and look.
    source: https://github.com/adamteale/facelapse/blob/main/images/player.jpg
    credit: Adam Teale
---

Pick a person you have named in Apple Photos and Facelapse finds their face in every picture, lines the faces up and morphs from one year to the next. You get a video of them growing up, saved to your Movies folder.

It chooses photos spaced evenly over time and prefers open eyes and faces turned to the camera. Click a photo to leave it out, or make it the one used for its month. Exports can be square, portrait (4:5) or story (9:16), with the date and age if you want them.

The work happens on your Mac. Originals kept in iCloud are downloaded first, so the first run can take a while.

Facelapse reads the private database of Photos, which a macOS update could change. If it cannot see your library, you have to grant it Full Disk Access. Only the library in its default place in your Pictures folder works. Your photos are not altered. A copy of the photo index and the cropped faces stay in the app's support folder, which can grow to several GB and has to be deleted separately.

Two optional extras straighten turned faces and even out the light. You install them from Terminal, at about 2.5 GB and 6.5 GB. They redraw faces with AI, and some of the models are licensed for non-commercial use only.

The project is new, with its first release in December 2026. It needs macOS 14 or later on Apple silicon. The app is not notarized, so macOS blocks the first launch until you allow it in Privacy & Security.
