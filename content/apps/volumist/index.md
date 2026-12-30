---
name: Volumist
summary: Sets the volume, output and equalizer of each app from the menu bar.
category: Media
tags:
  - audio
  - volume
  - equalizer
  - menu-bar
repository: https://github.com/jpdominguez/volumist
website: https://github.com/jpdominguez/volumist
license: MIT
licenseUrl: https://github.com/jpdominguez/volumist/blob/main/LICENSE
download: https://github.com/jpdominguez/volumist/releases/latest
freeDownload: true
macos: '14.2'
arch: both
notarized: false
alternativeTo:
  - soundsource
featured: false
added: '2026-12-30'
verified: '2026-12-30'
sources:
  - https://github.com/jpdominguez/volumist
  - https://github.com/jpdominguez/volumist/blob/5628481a67b95e05259c3b2837e5bf37f6024bd0/README.md
  - https://github.com/jpdominguez/volumist/blob/5628481a67b95e05259c3b2837e5bf37f6024bd0/docs/ARCHITECTURE.md
  - https://github.com/jpdominguez/volumist/blob/main/LICENSE
  - https://github.com/jpdominguez/volumist/releases/tag/v1.5.0
assets:
  - path: ./assets/mixer.webp
    source: https://github.com/jpdominguez/volumist/blob/5628481a67b95e05259c3b2837e5bf37f6024bd0/docs/screenshot.png
    credit: Juan Pedro Dominguez-Morales
    license: MIT
  - path: ./assets/sound-map.webp
    source: https://github.com/jpdominguez/volumist/blob/5628481a67b95e05259c3b2837e5bf37f6024bd0/docs/sound-map.png
    credit: Juan Pedro Dominguez-Morales
    license: MIT
  - path: ./assets/icon.png
    source: https://github.com/jpdominguez/volumist/blob/5628481a67b95e05259c3b2837e5bf37f6024bd0/Resources/AppIcon.icns
    credit: Juan Pedro Dominguez-Morales
    license: MIT; upstream app icon, trademarks retained
screenshots:
  - src: ./assets/mixer.webp
    alt: Volumist with sliders for Spotify, VLC, Teams and Discord, and the equalizer open for Spotify.
    source: https://github.com/jpdominguez/volumist/blob/5628481a67b95e05259c3b2837e5bf37f6024bd0/docs/screenshot.png
    credit: Juan Pedro Dominguez-Morales
  - src: ./assets/sound-map.webp
    alt: The Sound Map in Volumist, with app icons placed in a circle around the listener.
    source: https://github.com/jpdominguez/volumist/blob/5628481a67b95e05259c3b2837e5bf37f6024bd0/docs/sound-map.png
    credit: Juan Pedro Dominguez-Morales
icon: ./assets/icon.png
---

Turn the music down without touching your call, or play it on the speakers while the meeting stays in your headphones. Volumist lists the apps that are making sound, and gives each one a slider, a mute button and its own output. An app can also play on two devices at once.

Open an app's details for balance, a 10-band equalizer and leveling, which evens out loud and quiet parts. The Sound Map lets you drag apps around you, so a call seems to come from the front and music from behind. It works best with headphones. When a call starts, the other apps can fade down by themselves and come back when it ends.

SoundSource also hosts Audio Unit effect plug-ins, which Volumist does not. Volumist is free, and its code is open.

Limits to know first:

- Volume is set per app, so browser tabs can't be told apart.
- An app you adjust may start with a fraction of a second of silence.
- It uses two private macOS functions, which an update could break.
- The developer has tested it on macOS 27.2 with Apple silicon, not yet on an Intel Mac.

macOS asks for the audio capture permission, because the app has to read a sound to change it. Nothing is recorded, and the update check is off by default. Volumist needs macOS 14.2 or later. It is not notarized, so click Open Anyway under Privacy & Security the first time.
