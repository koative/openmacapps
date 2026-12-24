---
name: "Scroll Wheel Mission Control"
summary: "Switches desktops and opens Mission Control by holding a basic mouse's scroll wheel and dragging."
category: "Utilities"
tags:
  - mouse
  - window-management
  - gestures
  - desktop
repository: "https://github.com/enso-works/Macbook-scroll-wheel-mission-control"
website: "https://scrollwheelmissioncontrol.bavrk.com"
license: "MIT"
licenseUrl: "https://github.com/enso-works/Macbook-scroll-wheel-mission-control/blob/main/LICENSE"
download: "https://github.com/enso-works/Macbook-scroll-wheel-mission-control/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/enso-works/Macbook-scroll-wheel-mission-control"
  - "https://github.com/enso-works/Macbook-scroll-wheel-mission-control/blob/main/LICENSE"
  - "https://github.com/enso-works/Macbook-scroll-wheel-mission-control/releases/latest"
  - "https://scrollwheelmissioncontrol.bavrk.com"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/enso-works/Macbook-scroll-wheel-mission-control/main/Resources/AppIcon-1024.png"
    credit: "Ensar Bavrk"
    license: "MIT; upstream app icon, trademarks retained"
---

With any USB or Bluetooth mouse that has a clickable wheel, holding the wheel and dragging switches desktops and opens Mission Control. Each drag triggers one action using standard macOS shortcuts, while a plain click stays a middle click.

- Horizontal drags move one desktop left or right using natural or standard direction past a tunable drag threshold.
- Up and down drags default to Mission Control and App Exposé, or can switch to Show Desktop or nothing.
- Plain wheel clicks stay normal by default, or can open Mission Control, App Exposé, or nothing.
- Per-app rules turn gestures Off (Blender defaults to Off) or keep dragging while passing plain clicks through.
- Menu bar controls let you pause the app or check for updates, while Settings offers launch at login.

It requires macOS 13 Ventura or later on Apple silicon or Intel and needs Accessibility permission for middle-button events. Enable the Move left and right a space shortcuts in System Settings for desktop switching to work. Because releases are not notarized, first launch needs right-click and Open, or Open Anyway on macOS 15 or later; you can also build from source with make install.

There are no accounts, ads, or analytics. Only the optional update check, off by default, sends an anonymous request to GitHub and never downloads updates automatically.
