---
name: "Ring Stats"
summary: "Shows your Oura ring's Readiness, Sleep, Activity, heart rate and battery in the menu bar, fetched straight from Oura."
category: "Utilities"
tags:
  - menu-bar
  - health
  - battery
  - notifications
  - shortcuts
repository: "https://github.com/PetriLahdelma/ring-stats"
website: "https://github.com/PetriLahdelma/ring-stats"
license: "MIT"
licenseUrl: "https://github.com/PetriLahdelma/ring-stats/blob/main/LICENSE"
download: "https://github.com/PetriLahdelma/ring-stats/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
homebrew: "petrilahdelma/ring-stats/ring-stats"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/PetriLahdelma/ring-stats"
  - "https://github.com/PetriLahdelma/ring-stats/blob/main/LICENSE"
  - "https://github.com/PetriLahdelma/ring-stats/releases/tag/v1.4.2"
  - "https://github.com/PetriLahdelma/homebrew-ring-stats/blob/main/Casks/ring-stats.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/PetriLahdelma/ring-stats/blob/main/Sources/RingStats/Resources/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: Petri Lahdelma
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Ring Stats puts the scores from an Oura ring in the Mac menu bar. Click its icon and a popover shows Readiness, Sleep, Activity, heart rate, Stress, Resilience and the ring's battery. Tiles can be hidden, reordered and resized, and three themes present the same numbers. One value, such as today's Readiness, can sit in the menu bar itself.

The battery gets extra attention. Ring Stats shows it in the menu bar when it runs low, can notify you at a level you choose, and suggests charging before bed when the day's drain says the ring will not last the night. Notifications are off by default and respect quiet hours. Shortcuts actions return a stat or the battery level to Raycast, Alfred or a Stream Deck.

Oura offers no Mac app, so Ring Stats reads its web API. You create a free Oura developer application of your own and paste its client ID and secret, which are kept in the Keychain. Data goes from Oura to the Mac with no server in between, refreshes every 30 minutes and is held only in memory. Gen3 and Ring 4 need an active Oura Membership for API access, and scores appear once the phone app has synced.

Ring Stats runs in the App Sandbox and needs macOS 14 or later on Apple silicon or Intel. Version 1.4.2 is notarized. It is not affiliated with Oura.
