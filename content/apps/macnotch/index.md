---
name: "MacNotch"
summary: "Turns the MacBook notch into a Dynamic Island for music, timers, AirPods, charging, volume, brightness and a voice assistant."
category: "Utilities"
tags:
  - notch
  - media-controls
  - battery
  - airpods
  - shortcuts
alternativeTo:
  - notchnook
  - alcove
repository: "https://github.com/aashrithchittamuru/MacNotch"
website: "https://github.com/aashrithchittamuru/MacNotch"
license: "MIT"
licenseUrl: "https://github.com/aashrithchittamuru/MacNotch/blob/main/LICENSE"
download: "https://github.com/aashrithchittamuru/MacNotch/releases/latest"
macos: "26"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-17"
verified: "2026-12-17"
sources:
  - "https://github.com/aashrithchittamuru/MacNotch"
  - "https://github.com/aashrithchittamuru/MacNotch/blob/main/LICENSE"
  - "https://github.com/aashrithchittamuru/MacNotch/releases/tag/v1.3"
  - "https://github.com/koative/openmacapps/issues/127"
assets:
  - path: ./assets/icon.png
    source: https://github.com/aashrithchittamuru/MacNotch/releases/download/v1.3/MacNotch-1.3.dmg
    credit: MacNotch contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

MacNotch draws a Dynamic Island around a MacBook's camera notch. It shows the track playing in Apple Music or Spotify with its artwork, and hovering brings up playback controls. Charging, low battery, volume and brightness changes appear there in place of the macOS overlays, along with Clock app timers, the stopwatch, and AirPods or other headphones with their battery level. When two things happen at once, the second waits in a small circle beside the first. Hold the microphone key to talk to a voice assistant that runs on the Mac through Apple Intelligence and can open apps, set timers, add reminders and run Shortcuts. NotchNook covers similar ground and adds a file tray, and it also works on Macs without a notch, which MacNotch does not.

MacNotch 1.3 needs macOS 26 or later and a MacBook with a notch, and the build is Apple silicon only. It is signed with the developer's own certificate rather than an Apple Developer ID and is not notarized, so approve the first launch with Open Anyway in System Settings under Privacy & Security. Accessibility access lets it take over the volume, brightness and microphone keys. With that access it sees every key press, though the code acts only on those keys and Command-Space. Other apps and scripts can post their own activity through a `macnotch://activity` link or a matching system notification. Both are on by default and let any app show its own text and a link that opens when you click the activity; a Settings switch turns them off. Once a day it checks GitHub for a new release and installs it after you click, provided the new copy is signed with the same certificate. Album art lookups go to Apple's iTunes search.
