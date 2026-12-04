---
name: "Ping Warden"
summary: "Keeps Apple's AWDL wireless interface down during games and calls, and charts latency and jitter so you can judge the effect."
category: "Utilities"
tags:
  - network
  - wi-fi
  - gaming
  - menu-bar
  - streaming
repository: "https://github.com/oliverames/ping-warden"
website: "https://pingwarden.app"
license: "MIT"
licenseUrl: "https://github.com/oliverames/ping-warden/blob/main/LICENSE"
download: "https://github.com/oliverames/ping-warden/releases/latest"
macos: "13"
arch: both
notarized: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/oliverames/ping-warden"
  - "https://github.com/oliverames/ping-warden/blob/main/LICENSE"
  - "https://github.com/oliverames/ping-warden/releases/tag/v4.4.3"
  - "https://pingwarden.app"
  - "https://pingwarden.app/docs/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/oliverames/ping-warden/blob/main/Site/public/app-icon.png
    credit: Ping Warden contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Ping Warden switches off Apple Wireless Direct Link, the `awdl0` interface behind AirDrop, AirPlay and Handoff, while you play or take a call. AWDL activity can show up as lag spikes in cloud gaming services such as GeForce Now. You turn Ping Protection on from the menu bar, and a privileged helper watches the system's interface events, lowering `awdl0` again each time macOS brings it back.

The cost is plain: while protection is on, AirDrop, AirPlay, Handoff and other nearby-device features stop working. A 10-minute pause from the menu bar brings them back briefly, and AWDL is restored when protection stops.

- A dashboard shows live latency, jitter, failed probes and their history next to a count of how often the helper stepped in.
- Game Mode detection can turn protection on when a game comes to the front.
- On macOS 26 and later, Ping Protection is also a Control Center toggle that can sit in the menu bar.

The code is MIT-licensed and can be built and changed freely. In the prebuilt app, the dashboard, history and updates are free, but turning on Ping Protection needs a licence key bought through Gumroad. Stop Stutter, also in this catalogue, turns AWDL off without a key, but only while chosen streaming apps run.

The release is a signed and notarized disk image with a Universal app for Apple silicon and Intel Macs on macOS 13 or later. Installing the helper asks for administrator approval.
