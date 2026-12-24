---
name: "ftop"
summary: "A compact floating system monitor for Apple silicon Macs showing cores, memory, GPU, power and the busiest apps."
category: "Utilities"
tags:
  - system-monitoring
  - cpu
  - processes
  - temperature
  - system-monitor
repository: https://github.com/Nongfsq/ftop
website: https://github.com/Nongfsq/ftop
license: "MIT"
licenseUrl: https://github.com/Nongfsq/ftop/blob/main/LICENSE
download: https://github.com/Nongfsq/ftop/releases
macos: "15"
arch: apple-silicon
homebrew: "ftop"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/Nongfsq/ftop
  - https://github.com/Nongfsq/ftop/blob/main/LICENSE
  - https://github.com/Nongfsq/ftop/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/Nongfsq/ftop/main/Support/AppIcon.icns
    credit: "Nongfsq"
    license: "MIT (repository license); upstream project asset"
---

When a local model or long build pushes your Mac hard, ftop's floating glass panel replaces a spare terminal tab with live system readings. Drag any edge to resize it, and the layout rearranges itself. Right-click the panel or menu bar item to change settings, which stay synced with `~/.config/ftop/config.json5`.

The panel reports current values only, with no history graphs or disk panels, and displays unavailable readings rather than zeros when hardware omits a sensor. When hidden or fully covered, it stops sampling everything except up to three menu bar figures chosen from CPU, memory, swap, GPU, download, upload, or power.

- Groups per-core usage and frequency by core type. The GPU, watts, and temperature sit alongside.
- Tracks memory used, total, compressed, swap, system pressure, and network download and upload speeds.
- Ranks the busiest apps with helper processes folded into their parents, scaling CPU against the whole machine.
- Lets you quit or force-end your own processes, or run `sudo ftop grant` for a setuid root helper that reads system processes.

The app requires macOS 15 or later on Apple silicon and is Developer ID signed and notarized. Per-core frequency and temperature use private macOS interfaces (IOReport and HID sensors), which can break after OS updates and block Mac App Store distribution. Daily GitHub Releases checks auto-update the app unless you choose notify-only or never check.
