---
name: "Brooky"
summary: "Mixes microphones, instruments and app sound into one virtual microphone for calls, with a separate headphone mix."
category: "Media"
tags:
  - audio
  - microphone
  - mixing
  - calls
  - menu-bar
alternativeTo:
  - voicemeeter
repository: https://github.com/brookyapp/brooky
website: https://brookyapp.github.io
license: "GPL-3.0"
licenseUrl: https://github.com/brookyapp/brooky/blob/main/LICENSE
download: https://github.com/brookyapp/brooky/releases/latest
macos: "14"
arch: both
notarized: false
freeDownload: true
homebrew: brookyapp/tap/brooky
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/brookyapp/brooky
  - https://github.com/brookyapp/brooky/blob/main/LICENSE
  - https://github.com/brookyapp/brooky/releases/tag/v0.1.1
  - https://brookyapp.github.io
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/brookyapp/brooky/releases/download/v0.1.1/Brooky-0.1.1.dmg
    credit: Brooky contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Brooky lets the other side of a call hear more than your microphone. Add a guitar from an audio interface, a browser tab or the sound of the whole Mac, set the levels, and choose Brooky Out as the microphone in Zoom, Teams, Discord or OBS.

There are two mixes. One goes to the call and the other to your headphones, so you can hear a backing track loudly while the call gets it quietly, or leave your own voice out of your ears.

- Any single channel or stereo pair of an interface can be an input, with its own fader, mute and meter.
- Devices with different sample rates can be combined, and their clocks are kept in step.
- If a device is unplugged, it goes silent while the rest plays on.
- Mixing starts when an app listens and stops shortly after the call.

Voicemeeter does this kind of mixing on Windows and has no Mac version. Brooky is simpler, with two mixes and no effects such as an equalizer. It brings its own virtual device and needs no second driver next to it.

That device is a small audio driver. Installing it takes an administrator password and restarts the Mac's sound system for a moment. Capturing apps or system sound needs macOS 14.2 and a permission.

Version 0.1.1 is an early universal build for macOS 14 or later. It is self-signed and not notarized. The disk image is blocked at first launch until you allow it.
