---
name: "Maekbak"
summary: "Shows a colored dot and one number in the menu bar, and names the apps that are slowing the Mac down."
category: "Utilities"
tags:
  - menu-bar
  - system-monitor
  - network
  - memory
  - cpu
alternativeTo:
  - istat-menus
repository: https://github.com/taeStyle/Maekbak
website: https://itchworks.net/en/maekbak
license: "MIT"
licenseUrl: https://github.com/taeStyle/Maekbak/blob/main/LICENSE
download: https://github.com/taeStyle/Maekbak/releases/latest
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/taeStyle/Maekbak
  - https://github.com/taeStyle/Maekbak/blob/main/LICENSE
  - https://github.com/taeStyle/Maekbak/releases/tag/v1.1
  - https://itchworks.net/en/maekbak
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/taeStyle/Maekbak/releases/download/v1.1/Maekbak-1.1.dmg
    credit: Maekbak contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Maekbak sums up the state of your Mac in a colored dot. Green means all is well, yellow means it is a bit busy, and red means memory is running low. Next to it stands one number of your choice: network speed, free memory, processor or graphics load.

A click opens a small window that starts with a plain sentence, such as "Memory is getting tight".

- Network, processor, memory and graphics each have a graph of the last minute.
- The five apps using the most network, memory or processor time are listed by name.
- Helper processes count toward their app, so a browser with many tabs is one entry.
- The amount of data used today is added up for downloads and uploads.

When memory stays low for more than ten seconds, a single notification names the apps responsible. That is the only permission the app asks for.

iStat Menus shows far more, including temperatures, fans and disks, and has many settings. Maekbak leaves those out on purpose and answers one question at a glance. For anything deeper, a button opens Activity Monitor.

Measurements stay on the Mac, and the app goes online only to check for a new version. It speaks English and Korean; the name is Korean for pulse.

Version 1.1 is for Apple silicon and macOS 14 or later, though it has been tested on macOS 27 only. It is self-signed and not notarized, so macOS blocks the first launch until you allow it.
