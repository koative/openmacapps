---
name: Medic
summary: Checks your Mac's disk, space, startup items, security and backups, and explains what to do about each.
category: Utilities
tags:
  - maintenance
  - diagnostics
  - disk-health
  - disk-cleaner
bundles:
  - Botiquin
repository: https://github.com/hugocomunica/botiquin
website: https://github.com/hugocomunica/botiquin
license: MIT
licenseUrl: https://github.com/hugocomunica/botiquin/blob/main/LICENSE
download: https://github.com/hugocomunica/botiquin/releases/latest
freeDownload: true
macos: '12'
arch: both
notarized: false
homebrew: hugocomunica/tap/medic
featured: false
added: '2026-12-27'
verified: '2026-12-27'
sources:
  - https://github.com/hugocomunica/botiquin
  - https://github.com/hugocomunica/botiquin/blob/d48c6524726397ec6ff98f56c11d197271c06dd0/README.md
  - https://github.com/hugocomunica/botiquin/blob/d48c6524726397ec6ff98f56c11d197271c06dd0/Sources/Botiquin/Cleaner.swift
  - https://github.com/hugocomunica/botiquin/blob/d48c6524726397ec6ff98f56c11d197271c06dd0/Sources/Botiquin/Repair.swift
  - https://github.com/hugocomunica/botiquin/blob/main/LICENSE
  - https://github.com/hugocomunica/botiquin/releases/tag/v0.9-beta
assets:
  - path: ./assets/diagnosis.webp
    source: https://github.com/hugocomunica/botiquin/blob/d48c6524726397ec6ff98f56c11d197271c06dd0/docs/shot-diagnosis-light.png
    credit: hugocomunica
    license: MIT
  - path: ./assets/icon.png
    source: https://github.com/hugocomunica/botiquin/blob/d48c6524726397ec6ff98f56c11d197271c06dd0/docs/icon/icon-1024.png
    credit: hugocomunica
    license: MIT; upstream app icon, trademarks retained
screenshots:
  - src: ./assets/diagnosis.webp
    alt: Medic's Diagnosis page with two of six checks good and a list of what to do about security, backups and speed.
    source: https://github.com/hugocomunica/botiquin/blob/d48c6524726397ec6ff98f56c11d197271c06dd0/docs/shot-diagnosis-light.png
    credit: hugocomunica
icon: ./assets/icon.png
---

Open Medic and it checks six things at once: disk, free space, speed, startup items, security and backups. Each result says in plain words what it means, and anything worth fixing comes with a next step. You can copy the findings as a report for whoever helps you with your Mac.

The other pages go further:

- Disks reads the drive's own health data, such as life left, temperature, hours on and errors, and can time each disk.
- Free up space lists app caches, logs and downloads older than 90 days.
- Repair restarts Finder or the Dock and rebuilds a muddled Open With menu.
- Maintenance covers Time Machine, macOS updates and an optional weekly reminder.
- First aid walks you through Safe Mode, macOS Recovery and Disk Utility.

Medic removes nothing until you choose it. Caches, logs and downloads go to the Trash, where you can still take them back, and Apple's own caches are left out. Emptying the Trash is a separate step that asks first, because it is final.

Many USB enclosures hide a drive's health data, so an external SSD may show little. The app makes no network requests of its own.

Version 0.9 is a beta for macOS 12 or later, on Apple silicon and Intel, in English and Spanish. It is ad-hoc signed and not notarized, so macOS refuses the first launch until you click Open Anyway in Privacy & Security. In your Applications folder it is named Botiquin.
