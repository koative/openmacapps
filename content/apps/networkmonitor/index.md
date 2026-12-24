---
name: "NetworkMonitor"
summary: "Menu bar network speed, per-app data usage and an open-source firewall that blocks app connections and trackers."
category: "Privacy & security"
tags:
  - firewall
  - network
  - privacy
  - menu-bar
repository: "https://github.com/kevinabouhanna/NetworkMonitor"
website: "https://kevinabouhanna.github.io/NetworkMonitor/"
license: "Apache-2.0"
licenseUrl: "https://github.com/kevinabouhanna/NetworkMonitor/blob/main/LICENSE"
download: "https://github.com/kevinabouhanna/NetworkMonitor/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-11-06"
icon: "./assets/icon.png"
sources:
  - "https://github.com/kevinabouhanna/NetworkMonitor"
  - "https://github.com/kevinabouhanna/NetworkMonitor/blob/main/LICENSE"
  - "https://github.com/kevinabouhanna/NetworkMonitor/releases/latest"
  - "https://kevinabouhanna.github.io/NetworkMonitor/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/kevinabouhanna/NetworkMonitor/main/Resources/AppIcon.icns"
    credit: "Kevin Abouhanna"
    license: "MIT; upstream app icon, trademarks retained"
---

NetworkMonitor shows download and upload speed in the menu bar and ranks apps by the data they used on the current connection. Its Connections view lists the servers and companies each app talks to, and it can block any of them. An ad, tracker and malware blocklist can be applied to every app with one switch. It is for people who want to see where their Mac's traffic goes and stop it from a menu bar app.

It needs macOS 13 or later, on Apple silicon or Intel. The README says the release DMG is signed with a Developer ID and notarized by Apple. The app makes its own requests to GitHub for country and network data, the blocklists and update checks; each can be switched off. Updating from version 1.13 or earlier makes macOS ask for Location once more.
