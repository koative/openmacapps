---
name: "Polka"
summary: "Opens a notch panel with saved browser tabs, VPN switches, music, calendar, an on-device translator and the clipboard."
category: "Productivity"
tags:
  - notch
  - menu-bar
  - vpn
  - clipboard
  - media-controls
repository: "https://github.com/romabmstu/polka"
website: "https://romabmstu.github.io/polka/"
license: "MIT"
licenseUrl: "https://github.com/romabmstu/polka/blob/main/LICENSE"
download: "https://github.com/romabmstu/polka/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/romabmstu/polka"
  - "https://github.com/romabmstu/polka/blob/main/LICENSE"
  - "https://github.com/romabmstu/polka/releases/tag/v0.1.3"
  - "https://romabmstu.github.io/polka/"
  - "https://romabmstu.github.io/polka/install.html"
assets:
  - path: ./assets/icon.png
    source: https://github.com/romabmstu/polka/releases/download/v0.1.3/Polka-0.1.3-71.zip
    credit: Polka contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Polka puts the things you switch all day into a panel under the notch. Point at the notch and it opens; move away and it tucks back in. On a display without a notch it appears as a small capsule in the middle of the menu bar and follows the pointer between screens.

While closed it shows what is playing, a shield when a VPN is on and a countdown before the next meeting. Opened, it has several sections.

- Tabs saves pages into groups with Option-Shift-S from Safari, Chrome, Arc, Brave, Edge or Yandex Browser.
- VPN lists system VPN connections and Tunnelblick configurations, plus FSNT Client or Throne through their local API.
- Music shows title, artwork and a seek bar for whatever is playing, and Calendar has a Join button for Meet, Zoom, Teams, Jitsi and Webex links.
- Translator uses Apple's on-device translation on macOS 15 or later.
- A calculator with currency conversion, the last 30 clipboard items and a file shelf with AirDrop.
- Scenarios run several steps at once, such as quitting messengers, connecting a VPN and opening work apps.

Clipboard items marked as concealed are skipped, but passwords from apps that do not mark them may still be stored. The interface is in English and Russian.

Polka needs macOS 14 or later and is a universal build. It is not notarized, so the first launch needs a one-time Terminal command or approval in Privacy & Security; signed updates then install from inside the app.
