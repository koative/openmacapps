---
name: Bitfocus Companion
summary: "Controls broadcast gear, presentation software and other apps from a Stream Deck or a page of buttons in a browser."
category: Utilities
tags:
  - stream-deck
  - macros
  - automation
  - streaming
  - broadcast
  - cross-platform
alternativeTo:
  - stream-deck
repository: https://github.com/bitfocus/companion
website: https://bitfocus.io/companion
license: MIT
licenseUrl: https://github.com/bitfocus/companion/blob/main/LICENSE.md
download: https://bitfocus.io/companion
macos: "13"
arch: both
notarized: true
freeDownload: true
homebrew: "companion"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/bitfocus/companion
  - https://github.com/bitfocus/companion/blob/main/LICENSE.md
  - https://bitfocus.io/companion
  - https://github.com/bitfocus/companion/blob/main/docs/user-guide/6_interactive-buttons/web-buttons.md
  - https://github.com/bitfocus/companion/blob/main/docs/user-guide/6_interactive-buttons/emulator.md
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://cf-pub.bitfocus.io/companion/companion/companion-mac-arm64-5.1.5-10077-stable-16804076de.dmg
    credit: Bitfocus AS and Companion contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Companion turns a grid of buttons into a control desk for a live show. One press can cut to a camera on a video switcher, start a clip and change a slide, and the button then shows the state the equipment reports back.

You do not need a Stream Deck. The buttons also appear in any browser, so a tablet or phone on the same network can act as the panel, and an on-screen emulator behaves like a physical deck. If you own the hardware, several decks can be connected at once, along with control surfaces from other makers.

- More than 700 connection modules cover presentation switchers, broadcast equipment, video playback software and home automation.
- A button can stack several actions, delay each one, and do different things on press and release.
- Triggers run actions without a button, for example at a time interval or when a value changes.
- Other systems can press buttons over OSC, TCP, UDP, HTTP or WebSocket.

Setup happens in a web page that Companion serves, not in a regular Mac window. Elgato's Stream Deck app is made for the apps on one desk. Companion is aimed at audiovisual and broadcast work, where panels in several places share one configuration.

Bitfocus publishes separate builds for Apple silicon and Intel. Version 5.1.5 needs macOS 13 or later and is notarized.
