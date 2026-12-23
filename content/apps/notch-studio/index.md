---
name: "Notch Studio"
summary: "Lets you design your own panel for the MacBook notch by placing, sizing and coloring widgets on it."
category: "Utilities"
tags:
  - notch
  - widgets
  - timer
  - media-controls
  - customization
alternativeTo:
  - notchnook
repository: https://github.com/Dark-Shaun/NotchStudio
website: https://dark-shaun.github.io/NotchStudio/
license: "MIT"
licenseUrl: https://github.com/Dark-Shaun/NotchStudio/blob/main/LICENSE
download: https://github.com/Dark-Shaun/NotchStudio/releases/latest
macos: "14"
arch: both
notarized: false
freeDownload: true
homebrew: dark-shaun/tap/notch-studio
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/Dark-Shaun/NotchStudio
  - https://github.com/Dark-Shaun/NotchStudio/blob/main/LICENSE
  - https://github.com/Dark-Shaun/NotchStudio/releases/tag/v1.0.0
  - https://dark-shaun.github.io/NotchStudio/
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/Dark-Shaun/NotchStudio/releases/download/v1.0.0/NotchStudio-1.0.0.dmg
    credit: Notch Studio contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Notch Studio starts with an empty black shape under the notch and lets you decide what goes on it. You drag widgets into place, set their size and color, and preview the result in the real notch before you keep it.

One design has four sizes: compact, medium, large, and wings that sit on either side of the notch. You also choose when it is visible, which can be always, only while a timer runs, or only when the pointer is over the notch.

There are four widgets so far.

- A focus timer.
- A daily word goal that counts the words in one document you pick.
- The current track in Music or Spotify, with playback buttons.
- The title and time of your next calendar event.

NotchNook comes with a finished layout and more tools, including a place to drop files. Notch Studio has fewer parts, and its point is that the arrangement is yours.

Permissions are requested only for the widgets you use, such as the calendar for the next event. The app is sandboxed and has no network access. Publishing a design also turns on opening at login, and the menu bar item turns it off again.

On a Mac without a notch, the panel hangs from the top center of the screen. Version 1.0.0 is a universal build for macOS 14 or later. It is ad-hoc signed and not notarized, so macOS blocks the first launch until you allow it.
