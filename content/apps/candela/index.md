---
name: "Candela"
summary: "Tracks display wear and protects OLED panels from burn-in, with monitor checkups and external display controls."
category: "Utilities"
tags:
  - display
  - monitors
  - brightness
  - menu-bar
repository: https://github.com/Rydersel/Candela
website: https://candela.fyi
license: "MIT"
licenseUrl: https://github.com/Rydersel/Candela/blob/main/LICENSE
download: https://github.com/Rydersel/Candela/releases
macos: "14"
arch: apple-silicon
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/Rydersel/Candela
  - https://github.com/Rydersel/Candela/blob/main/LICENSE
  - https://github.com/Rydersel/Candela/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/Rydersel/Candela/main/Candela/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: "Ryder Selikow and Candela contributors"
    license: "MIT; upstream project asset, trademarks retained"
---

When you run an OLED panel or external monitor all day, Candela tracks wear and gradually dims bright areas that sit unchanged while moving content stays bright. It builds a coarse lit-area map for enrolled panels without storing screen content. It also logs panel hours and per-app time, exporting the record as one integrity-checked file.

Several core controls rely on undocumented macOS APIs, including mode switching, virtual displays, the HDR toggle, and menu-bar auto-hide. A future macOS release can break them until fixes land, though a built-in conformance check detects that. Candela requires macOS 14 or later on Apple silicon. Hardware brightness, contrast, and volume need a monitor and cable that support DDC/CI; write-only panels are tracked by the last value sent.

Additional tools include one-click menu-bar and Dock auto-hide, dimming when you step away or lock, and settings that persist across replugs and reboots. A guided checkup grades display defects and wear into a saved report. You also get software dimming below the hardware floor, hidden HiDPI resolutions, layout controls, mirroring, and rotation. While the screen is locked, media keys return to macOS until you unlock.

Accessibility permission is requested only for media keys on external displays, and Screen Recording only for measured exposure sampling. Candela checks for updates automatically, asks before installing, and refuses updates whose signature fails to match.
