---
name: "OpenSpatial"
summary: "Turns the sound of every app into 7.1 surround for any headphones, with camera head tracking and a 3D view of the speakers."
category: "Media"
tags:
  - audio
  - headphones
  - menu-bar
  - volume
  - local-ai
repository: "https://github.com/dortanes/openspatial"
website: "https://github.com/dortanes/openspatial"
license: "GPL-3.0"
licenseUrl: "https://github.com/dortanes/openspatial/blob/main/LICENSE"
download: "https://github.com/dortanes/openspatial/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/dortanes/openspatial"
  - "https://github.com/dortanes/openspatial/blob/main/LICENSE"
  - "https://github.com/dortanes/openspatial/releases/tag/v1.2.0"
assets:
  - path: ./assets/icon.png
    source: https://github.com/dortanes/openspatial/blob/main/.github/assets/appicon.png
    credit: OpenSpatial contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

OpenSpatial places the sound of every app around your head. It installs its own Core Audio driver, based on BlackHole, routes apps through it and renders a 7.1 speaker layout for whatever headphones you choose as the output, wired or wireless. Stereo is spread to all the speakers, and 5.1 gets its missing back channels.

With head tracking on, the Mac's camera follows your head so the front stays where the screen is. Other settings change the room:

- two studio control rooms, a small and a large concert hall, or no room at all;
- an AI surround mode that pulls the voice to the center, running HT-Demucs on the Neural Engine;
- loudness boost and leveling, plus tone controls;
- a 3D view that shows each speaker playing.

AI surround adds about two seconds of delay, so it suits music more than video or games. A bundled Safari extension asks Netflix for its 5.1 track instead of stereo. Windows games running under Wine can output full 7.1 to the driver.

First launch asks for your password to install the driver, and for the microphone permission, which is how OpenSpatial hears other apps. The camera is needed only for head tracking. OpenSpatial needs macOS 15 or later on Apple silicon. Version 1.2.0 is signed and notarized.
