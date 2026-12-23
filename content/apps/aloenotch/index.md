---
name: "AloeNotch"
summary: "Opens the MacBook notch on hover into a panel for now playing, a file shelf, clipboard history, timers, calendar and weather."
category: "Utilities"
tags:
  - notch
  - menu-bar
  - music
  - clipboard
  - timer
alternativeTo:
  - notchnook
  - alcove
repository: "https://github.com/xnucade/AloeNotch"
website: "https://aloenotch.com"
license: "MIT"
licenseUrl: "https://github.com/xnucade/AloeNotch/blob/main/LICENSE"
download: "https://github.com/xnucade/AloeNotch/releases/latest"
macos: "26"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/xnucade/AloeNotch"
  - "https://github.com/xnucade/AloeNotch/blob/main/LICENSE"
  - "https://github.com/xnucade/AloeNotch/releases/tag/v0.16.0"
  - "https://aloenotch.com"
  - "https://aloenotch.com/privacy"
  - "https://lo.cafe/notchnook"
assets:
  - path: ./assets/icon.png
    source: https://github.com/xnucade/AloeNotch/releases/download/v0.16.0/AloeNotch-0.16.0.dmg
    credit: AloeNotch contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

AloeNotch stays pure black around the camera until you hover the notch or press Control-Option-N. Then it opens into a panel. The track playing in Apple Music, Spotify or a YouTube tab shows with artwork, transport controls and a scrubber you can drag, and optional synced lyrics and equalizer bars run under the title.

- A shelf catches files you drag onto the notch and keeps them across launches. A right-click compresses a file or converts an image.
- Clipboard history holds the last 24 copies in memory only, with up to six pinned and search across all of them.
- A timer, stopwatch or focus session takes over the closed strip while it runs.
- The next 24 hours of your calendar, local weather and a clock sit side by side.
- Optional replacements for the volume and brightness overlays, an output device switcher and a keep-awake switch.

Small notes appear for Caps Lock, a muted microphone, low battery and headphones connecting. While an app is full screen, the pointer cannot open the panel. On displays without a notch, AloeNotch draws its own strip in the same place. Its shelf, clipboard history and calendar cover much of what NotchNook offers, but current versions need macOS 26 on Apple silicon.

Version 0.16.0 needs macOS 26 on Apple silicon. Version 0.6.0 remains the last build for Intel Macs and macOS 15, without further fixes. The app is signed with the developer's own certificate and not notarized, so the first launch needs Open Anyway in Privacy & Security. Calendar, location, Bluetooth and audio recording access are only requested when you switch on the feature that needs them.
