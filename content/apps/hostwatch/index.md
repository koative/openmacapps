---
name: "Hostwatch"
summary: "Learns what normally runs on a Mac and flags or blocks unusual processes, file access, launches and network connections."
category: "Privacy & security"
tags:
  - security
  - monitoring
  - firewall
  - network
  - coding-agents
repository: "https://github.com/everythings-gonna-be-alright/Hostwatch"
website: "https://hostwatch.tech"
license: "PolyForm-Shield-1.0.0"
sourceAvailability: "source-available"
licenseNotes: "PolyForm Shield allows free use at home and at work but forbids using the code to build a product that competes with Hostwatch or its planned server and cloud editions. Versions up to 0.11.1 remain under MIT."
licenseUrl: "https://github.com/everythings-gonna-be-alright/Hostwatch/blob/main/LICENSE"
download: "https://github.com/everythings-gonna-be-alright/Hostwatch/releases/latest"
macos: "26"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/everythings-gonna-be-alright/Hostwatch"
  - "https://github.com/everythings-gonna-be-alright/Hostwatch/blob/main/LICENSE"
  - "https://github.com/everythings-gonna-be-alright/Hostwatch/releases/tag/v0.27.0"
  - "https://hostwatch.tech"
  - "https://hostwatch.tech/docs/privacy-security-and-limits.html"
assets:
  - path: ./assets/icon.png
    source: https://github.com/everythings-gonna-be-alright/Hostwatch/blob/main/assets/AppIcon.icns
    credit: Hostwatch contributors
    license: PolyForm-Shield-1.0.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Hostwatch records what runs on your Mac, which files each process touches and where it connects, then spends a learning day building a baseline. After that, only the unusual reaches you. Related signs, such as a new binary that writes to a launch folder and then calls out to an unknown host, are joined into one story you can read on a timeline.

- Time Travel scrolls back through recorded activity, and a network map shows who reaches the Mac and where traffic goes.
- A package guard checks package installs against lists of compromised packages.
- Launch and file protection can hold a new program or a write to a protected file until you allow it.
- An optional pf firewall blocks outgoing connections, and a guard watches what Claude Code runs.
- Ask AI sends an event to Claude or to Apple's on-device model for an explanation, only when you ask.

Each protection has Watch, Ask and Strict modes. The package guard starts on, launch and file protection start in Watch, and the firewall starts off. Hostwatch never deletes anything.

A root collector built on Endpoint Security does the watching, so setup needs Full Disk Access and an administrator password. The project calls itself a working prototype. Its firewall does not cover programs running as root or virtual machines with bridged or NAT networking, and containers are judged by destination only. Version 0.27.0 is a Universal build for macOS 26 or later, signed and notarized. The developer says recorded data stays on the Mac, encrypted, with passwords and tokens masked.
