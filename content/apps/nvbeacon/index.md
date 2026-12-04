---
name: "NVBeacon"
summary: "Watches remote NVIDIA GPU servers over SSH from the menu bar, showing load, memory, processes and when jobs finish."
category: "Developer tools"
tags:
  - system-monitoring
  - monitoring
  - ssh
  - menu-bar
  - notifications
repository: "https://github.com/jaein4722/NVBeacon"
website: "https://jaein4722.github.io/NVBeacon/"
license: "MIT"
licenseUrl: "https://github.com/jaein4722/NVBeacon/blob/master/LICENSE"
download: "https://github.com/jaein4722/NVBeacon/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "jaein4722/tap/nvbeacon"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/jaein4722/NVBeacon"
  - "https://github.com/jaein4722/NVBeacon/blob/master/LICENSE"
  - "https://github.com/jaein4722/NVBeacon/releases/tag/v0.9.1"
  - "https://jaein4722.github.io/NVBeacon/"
  - "https://github.com/jaein4722/homebrew-tap/blob/main/Casks/nvbeacon.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/jaein4722/NVBeacon/releases/download/v0.9.1/NVBeacon-0.9.1.dmg
    credit: NVBeacon contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

NVBeacon logs in to your GPU servers over plain SSH, runs `nvidia-smi` and shows the result in the menu bar. You see whether a server is busy, which GPU runs your job and what else shares it, without opening Terminal. Nothing gets installed on the server, and there is no account or cloud service.

For each GPU it shows utilization, memory, temperature and process count, across as many servers as you add. Busy detection can go by processes, memory or utilization, and your own jobs are highlighted.

- Every GPU process with its user, PID, memory use and command line.
- CPU, RAM, swap and network throughput for the rest of the machine.
- A notification when a watched process exits or a starred GPU stays idle.
- Optional per-user GPU history for up to 24 hours.

Servers come from manual entry or your `~/.ssh/config`, with SSH keys or passwords, and host keys are checked against your `known_hosts`. Refresh runs every 1 to 300 seconds. A QR code moves the server list to the iPhone and iPad version. The interface is in English, Korean and Simplified Chinese.

NVBeacon needs macOS 14 or later on Apple silicon. Version 0.9.1 is signed and notarized, and a Homebrew tap from the developer installs it.
