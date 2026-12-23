---
name: "PerfLimiter"
summary: "Limits GPU power and CPU use on Apple silicon Macs, sets fan speed and shows load, power draw and temperature."
category: "Utilities"
tags:
  - "system-monitor"
  - "menu-bar"
  - "cpu"
  - "power"
  - "temperature"
  - "local-ai"
repository: "https://github.com/OpenIteration/PerfLimiter"
website: "https://openiteration.github.io/PerfLimiter/"
license: "MIT"
licenseUrl: "https://github.com/OpenIteration/PerfLimiter/blob/main/LICENSE"
download: "https://github.com/OpenIteration/PerfLimiter/releases/latest"
freeDownload: true
macos: "14"
arch: "apple-silicon"
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/OpenIteration/PerfLimiter"
  - "https://openiteration.github.io/PerfLimiter/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/OpenIteration/PerfLimiter/releases/download/v2.4.1/PerfLimiter-2.4.1.dmg
    credit: OpenIteration
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

PerfLimiter holds back the GPU and CPU of an Apple silicon Mac when you would rather have less heat, noise or battery drain than full speed. Two sliders set the limits, and one switch gives control back to macOS.

The two limits are not alike. The GPU slider sets a power target in the graphics driver, so the chip lowers its own clock. No such control exists for the CPU. There the app pauses and resumes busy programs many times a second, which makes them stutter, and adds Low Power Mode at lower levels.

- Fans can be held at a speed you choose, until the chip reaches 95 °C.
- The amount of memory the GPU may use can be raised to fit a large language model.
- A single app can be given its own CPU budget.
- On XDR displays, normal windows can use some of the brightness reserved for HDR.
- Graphs cover the CPU, GPU, Neural Engine, power, temperature, fans and battery.

All of this needs a helper that runs as root, installed once with an administrator password. It also adds a `plctl` command. Limits are released when you quit or if the app crashes.

Several controls rely on undocumented driver settings, and the project has tested them on one machine only, a MacBook Pro with M4 Max. A button called Check this Mac tries each control and reports which ones work on yours. The repository is only days old, so be careful on a Mac you depend on.

It needs macOS 14 or later. The app is ad-hoc signed and not notarized, and macOS blocks it until you click Open Anyway.
