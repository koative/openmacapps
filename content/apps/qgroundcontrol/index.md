---
name: "QGroundControl"
summary: "A ground control station for PX4 and ArduPilot drones, with mission planning, a live flight view and vehicle setup."
category: "Utilities"
tags: ["drones", "flight-controller", "mavlink", "cross-platform"]
repository: "https://github.com/mavlink/qgroundcontrol"
website: "https://qgroundcontrol.com"
license: "Apache-2.0 OR GPL-3.0-only"
licenseUrl: "https://github.com/mavlink/qgroundcontrol/blob/master/.github/COPYING.md"
download: "https://github.com/mavlink/qgroundcontrol/releases/latest"
macos: "14.4"
arch: both
notarized: true
homebrew: "qgroundcontrol"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
sources: ["https://github.com/mavlink/qgroundcontrol", "https://github.com/mavlink/qgroundcontrol/blob/master/.github/COPYING.md", "https://github.com/mavlink/qgroundcontrol/blob/master/LICENSE-APACHE", "https://github.com/mavlink/qgroundcontrol/blob/master/LICENSE-GPL", "https://github.com/mavlink/qgroundcontrol/releases", "https://docs.qgroundcontrol.com/master/en/qgc-user-guide/getting_started/download_and_install.html"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/mavlink/qgroundcontrol/blob/master/deploy/macos/qgroundcontrol.icns", "credit": "QGroundControl contributors (Dronecode)", "license": "Apache-2.0 OR GPL-3.0-only; upstream project asset, trademarks retained"}]
---

Connect a PX4, ArduPilot, or other MAVLink-enabled drone to plan autonomous missions, watch live flight telemetry, and configure hardware. You can plan, edit, and fly waypoint routes, survey grids, and structure scans. During flight, the live view pairs a map with instruments and full telemetry. You can monitor several vehicles at once. It also displays and records GStreamer-based UDP RTP or RTSP video streams inside the flight display, with receiver settings available for discovered streams.

Guided setup wizards handle sensor calibration, radio setup, flight modes, and power configuration, while the Fact System lets you inspect and edit every vehicle parameter. You can manage ArduPilot Lua scripts on supported vehicles. Diagnostics include a MAVLink Inspector, a console, and onboard log download and analysis. In v5.1, the HUD pitch indicator changed. Pitching nose-down now moves the indicator down, matching the roll convention.

QGroundControl runs on macOS 14.4 or later on both Apple silicon and Intel Macs, and also ships for Windows, Linux, Android, and iOS. It uses Apache-2.0 or GPL-3.0-only licensing. The download is signed and notarized by Apple.
