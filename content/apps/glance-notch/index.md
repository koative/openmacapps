---
name: "Glance"
summary: "Turns the MacBook notch into a small panel for the current song, calendar, battery and a shelf for files."
category: "Utilities"
tags:
  - "notch"
  - "media-controls"
  - "calendar"
  - "menu-bar"
  - "drag-and-drop"
alternativeTo:
  - "notchnook"
  - "alcove"
repository: "https://github.com/heyimteee/glance"
website: "https://heyimteee.github.io/glance/"
license: "MIT"
licenseUrl: "https://github.com/heyimteee/glance/blob/main/LICENSE"
download: "https://github.com/heyimteee/glance/releases/latest"
freeDownload: true
macos: "14"
arch: "apple-silicon"
notarized: false
homebrew: "heyimteee/tap/glance"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/heyimteee/glance"
  - "https://heyimteee.github.io/glance/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/heyimteee/glance/releases/download/v1.3.6/Glance-v1.3.6-arm64.dmg
    credit: heyimteee
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Glance opens a panel under the notch when you move the pointer there. It shows what is playing with artwork and controls, a week of calendar events and reminders, and the battery. Move away and it shrinks back, leaving a thin strip while music is on.

Playback works with Apple Music, Spotify and most things that play in a browser. You can seek, shuffle and repeat from the panel.

The Shelf is a place to park files. Drag something onto the notch or paste it with ⌘V, look at it with Space, and later drag it out again or send it by AirDrop. Several items can be selected together.

Glance is deliberately smaller than the apps it resembles:

- Alcove adds lock screen widgets and replaces the volume and brightness overlays. Glance does neither.
- NotchNook has a clipboard history, a file converter and timers, which are missing here.
- In return, it asks for no Accessibility or camera access and has no Dock icon.

Low memory use is the project's main aim. Its own test on one MacBook measured 15.9 MB while idle, and about 34 MB with the panel open. Calendar and Reminders access is optional, and the developer says no usage data is collected.

The app is for Apple silicon Macs with macOS 14 or later. It is ad-hoc signed and not notarized, so macOS may ask you to approve the first launch in Privacy & Security. After an update, it may also ask for calendar access again. Settings are in its menu bar menu.
