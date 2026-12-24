---
name: "Ballast"
summary: "Lists Docker containers on a Synology NAS over SSH and starts, stops, or restarts them from the menu bar."
category: "Developer tools"
tags:
  - docker
  - containers
  - ssh
  - menu-bar
repository: "https://github.com/bryanmanio/ballast"
website: "https://ballast.ing/"
license: "GPL-3.0"
licenseUrl: "https://github.com/bryanmanio/ballast/blob/main/LICENSE"
download: "https://github.com/bryanmanio/ballast/releases/latest"
macos: "26"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/bryanmanio/ballast"
  - "https://github.com/bryanmanio/ballast/blob/main/LICENSE"
  - "https://github.com/bryanmanio/ballast/releases/latest"
  - "https://ballast.ing/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/bryanmanio/ballast/releases/download/v1.3/Ballast-1.3.dmg"
    credit: "Mediumrare Inc. (Ballast)"
    license: "GPL-3.0; upstream app icon, trademarks retained"
---

Click any Docker container on your Synology NAS to open its web interface in a browser, or hover to start, stop, or restart it. Ballast reads Docker's state and healthchecks, logs exits, crashes, restarts, and updates in a history view, and opens from anywhere with `⌥⌘B`. You can filter with `⌘F`, refresh with `⌘R`, and enable crash notifications in Settings.

Unlike Container Manager, Ballast queries each image's own registry to flag available updates with a blue arrow. It never installs updates itself. Instead, you copy the update command for compose containers and run it over SSH. Labels in your compose files let you set custom URLs, ports, paths, display names, groups, and hidden containers.

Setup requires macOS 26 or later, SSH enabled with an admin-group NAS account, a passphrase-free SSH key, and a root-owned helper script allowed to run with sudo. The app connects over SSH using `~/.ssh/config`, keeps the Docker socket unexposed, and never stores credentials. Releases are signed and notarized. The app checks GitHub once a day for new versions. Synology DSM updates can reset `sshd_config`, requiring you to rerun `deploy-key.sh`.
