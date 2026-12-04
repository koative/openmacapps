---
name: "Fan Control"
summary: "Shows fan speeds and temperatures, sets fans by slider or preset, and raises them by rules tied to CPU, GPU or battery heat."
category: "Utilities"
tags: ["temperature", "hardware", "system-monitoring", "menu-bar"]
alternativeTo: ["macs-fan-control"]
repository: "https://github.com/ShahzaibAli02/Fanny-MacOs-FanControl"
website: "https://github.com/ShahzaibAli02/Fanny-MacOs-FanControl"
license: "MIT"
licenseUrl: "https://github.com/ShahzaibAli02/Fanny-MacOs-FanControl/blob/main/LICENSE"
download: "https://github.com/ShahzaibAli02/Fanny-MacOs-FanControl/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/ShahzaibAli02/Fanny-MacOs-FanControl"
  - "https://github.com/ShahzaibAli02/Fanny-MacOs-FanControl/blob/main/LICENSE"
  - "https://github.com/ShahzaibAli02/Fanny-MacOs-FanControl/releases/tag/v2.0"
  - "https://crystalidea.com/macs-fan-control"
---

Fan Control shows how fast each fan in your Mac is spinning and lets you take over from the system. Drag a slider to set a target speed, or press one of the presets: Min, 20%, 50%, 80% or Max. A linked mode moves every fan together.

The rules engine handles the automatic case. You write a rule such as "if the CPU reaches 75 °C, run all fans at 80%", and rules can watch the CPU, GPU or battery temperature. When several rules match, the highest speed wins, and control goes back to macOS once the temperature falls. Rise and fall rates, a hysteresis margin and an eight-second cooling check keep the fans from hunting up and down.

Writing to the System Management Controller needs administrator rights. On first launch you press Authorize and enter your password once, and the app installs a small privileged helper inside its bundle that reads and writes the fan registers. Choosing Auto, pressing Reset All to Auto or quitting the app hands the fans back to macOS.

Macs Fan Control also sets constant or sensor-driven speeds, but it is closed source and follows one sensor per fan. Fan Control evaluates several temperature rules at once.

The app needs macOS 13 or later and runs on Apple silicon and Intel from one Universal build. Version 2.0 is signed with a Developer ID but not notarized, so Gatekeeper asks for confirmation the first time. The interface follows the system language in English, French, German, Spanish or Simplified Chinese.
