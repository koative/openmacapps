---
name: "PurrCore"
summary: "Runs an animated pet, even your own, in the menu bar at the pace of the CPU, above a hardware monitor."
category: "Utilities"
tags:
  - system-monitor
  - system-monitoring
  - menu-bar
  - desktop-pet
  - hardware
  - usb
alternativeTo:
  - istat-menus
repository: "https://github.com/aliaksandryasiukatsis/purrcore"
website: "https://github.com/aliaksandryasiukatsis/purrcore"
license: "GPL-3.0"
licenseUrl: "https://github.com/aliaksandryasiukatsis/purrcore/blob/main/LICENSE"
download: "https://github.com/aliaksandryasiukatsis/purrcore/releases/latest"
freeDownload: true
macos: "14"
arch: both
notarized: false
homebrew: "aliaksandryasiukatsis/tap/purrcore"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/aliaksandryasiukatsis/purrcore"
  - "https://github.com/aliaksandryasiukatsis/purrcore/blob/main/LICENSE"
  - "https://github.com/aliaksandryasiukatsis/purrcore/releases/tag/v0.9.2"
  - "https://github.com/aliaksandryasiukatsis/purrcore/blob/main/NOTICE"
screenshots: []
assets: []
---

A small animal runs in your menu bar, faster when the processor is busy and at rest when it is idle. It can be your own pet. Drop a photo, an animated GIF or a sheet of drawings into Pet Studio, look at the preview, and apply it. Pictures are processed on the Mac.

Click the pet and you get a system monitor. It shows processor load split into performance and efficiency cores, graphics use, memory and network, with processes grouped under the app they belong to. About 65 common macOS and developer processes have a plain explanation of what they do. History goes back seven days in a local database.

The part few monitors have is the hardware view:

- a map of each USB-C, Thunderbolt and HDMI port and what is attached
- the refresh rates a display reports, compared with the one in use
- the rating stored in a USB-C cable, where the cable has one
- charge levels of wireless devices, marked with the age of the reading
- health figures for internal and external SSDs

iStat Menus has more sensors, alerts and layouts. PurrCore concentrates on explaining what it finds, and it needs no administrator password. On desktop Macs it does not show total power use, because the Mac offers no such figure.

The interface is in English and Russian. There is no telemetry; an update check contacts GitHub, and a smart plug in Home Assistant can be connected if you want its power reading.

Version 0.9.2 comes as separate zips for Apple silicon and Intel, for macOS 14 or later. Both are ad-hoc signed and not notarized, so allow the first launch in Privacy & Security.
