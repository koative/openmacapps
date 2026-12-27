---
name: "FanBar"
summary: "A menu bar fan controller that shows Mac temperatures and fan speeds and applies fixed or curve-based fan presets."
category: "Utilities"
tags:
  - temperature
  - system-monitoring
  - menu-bar
  - widgets
alternativeTo:
  - macs-fan-control
repository: https://github.com/helson-lin/FanBar
website: https://getfanbar.com
license: "GPL-3.0"
licenseUrl: https://github.com/helson-lin/FanBar/blob/main/LICENSE
download: https://github.com/helson-lin/FanBar/releases
homebrew: "fanbar"
macos: "11"
arch: both
notarized: true
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/helson-lin/FanBar
  - https://github.com/helson-lin/FanBar/blob/main/LICENSE
  - https://github.com/helson-lin/FanBar/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/helson-lin/FanBar/main/Assets/FanBar.icns
    credit: "helson-lin and FanBar contributors"
    license: "GPL-3.0; upstream project asset, trademarks retained"
---

Track CPU, GPU, SSD, and battery temperatures alongside fan RPM in the menu bar. Leave cooling to macOS, or switch to a fixed RPM or Silent, Balanced, Performance, or Extreme presets. Each preset has an editable temperature-to-RPM curve and can revert to automatic control after 15, 30, or 60 minutes. On macOS 14 or later, a desktop widget displays snapshots on WidgetKit's schedule rather than every second.

Manual control requires approving a signed root helper. The app needs macOS 11 or later on Apple silicon or Intel Macs exposing readable AppleSMC fan data. AppleSMC is undocumented: lowering fan speeds can increase temperature, and sustained high speeds can increase noise, power use, and mechanical wear. Targets stay within each fan's reported range, and FanBar attempts to restore automatic control on quit, disconnect, or helper failure. The build is notarized, so macOS opens it normally.

You can stack menu bar metrics into two-row columns and monitor external NVMe drives with native SMART, polled at most once every 30 seconds. Optional alerts fire between 60 and 105°C, CSV logs write every 2 to 60 seconds, and the `fanbar` CLI supports JSON output and Raycast. Unlike Macs Fan Control, FanBar includes a command-line interface for automation.

Update checks hit `update.getfanbar.com`, counting daily checks by app version unless you turn off automatic updates. An opt-in weekly ping adds install week, Mac model, macOS major version, chip architecture, and Cloudflare-inferred country, storing no IP address, device ID, or serial number.
