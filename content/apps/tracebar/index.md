---
name: "TraceBar"
summary: "Menu bar traceroute monitor in the style of mtr, with per-hop latency, packet loss and a latency heatmap."
category: "Developer tools"
tags:
  - network
  - menu-bar
  - developer-utilities
repository: "https://github.com/tracebar-app/tracebar"
website: "https://tracebar.app"
license: "MIT"
licenseUrl: "https://github.com/tracebar-app/tracebar/blob/main/LICENSE"
download: "https://github.com/tracebar-app/tracebar/releases/latest"
macos: "14.6"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/tracebar-app/tracebar"
  - "https://github.com/tracebar-app/tracebar/blob/main/LICENSE"
  - "https://github.com/tracebar-app/tracebar/releases/tag/1.2.5"
  - "https://tracebar.app"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/tracebar-app/tracebar/main/TraceBar/TraceBar/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "TraceBar contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

When a connection starts dropping packets, open TraceBar from the menu bar to watch a live traceroute without firing up a terminal. It keeps probing in the background like mtr and shows how each hop behaves over time.

- Measures per-hop latency, packet loss, and hostnames continuously.
- Draws a live latency sparkline right in the menu bar.
- Plots earlier runs on a scrolling, time-normalized heatmap with selectable color schemes.
- Speeds up probing while the panel is open and slows down when idle.
- Lets you tune probe intervals, history window, max hops, DNS resolution, and color schemes.

TraceBar runs as a single-process, sandboxed SwiftUI app. It uses unprivileged ICMP sockets, so it needs no root privileges or separate helper daemon.

You need macOS 14.6 or later to run it, and Xcode 15 or later if you build from source. Besides the GitHub release download, TraceBar is on the Mac App Store and installs via Homebrew cask from the project's tap.
