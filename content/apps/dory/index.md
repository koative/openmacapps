---
name: "Dory"
summary: "Runs Docker containers, Kubernetes and Linux virtual machines on Apple silicon from one Mac app."
category: "Developer tools"
tags:
  - containers
  - docker
  - kubernetes
  - virtual-machines
  - virtualization
  - development
alternativeTo:
  - docker-desktop
repository: "https://github.com/Augani/dory"
website: "https://usedory.dev/"
license: "GPL-3.0"
licenseUrl: "https://github.com/Augani/dory/blob/main/LICENSE"
download: "https://github.com/Augani/dory/releases/latest"
freeDownload: true
macos: "14"
arch: apple-silicon
notarized: true
homebrew: "augani/dory/dory"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/Augani/dory"
  - "https://github.com/Augani/dory/blob/main/LICENSE"
  - "https://github.com/Augani/dory/releases/tag/v0.4.5"
  - "https://github.com/Augani/dory/blob/v0.4.5/README.md"
  - "https://usedory.dev/"
screenshots: []
assets:
  - path: ./assets/icon.png
    source: "https://github.com/Augani/dory/blob/main/Dory/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png"
    credit: "Augustus Otu"
    license: "GPL-3.0; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Open Dory once and the usual `docker` and `docker compose` commands work in Terminal, backed by a Linux engine the app runs for you. Its window lists containers, images, volumes, networks and Compose projects, with the settings for memory, storage and domains beside them.

The base download holds only the container engine and its tools. You add the rest from inside the app, and each part shows its size before it downloads:

- Kubernetes, a local k3s cluster with a resource browser
- headless Linux machines based on Alpine
- graphical Debian, Ubuntu and Kali desktops

Linux machines are separate virtual machines with their own disk, address and snapshots. Containers share one engine instead, with a memory ceiling you set. If you are moving from Docker Desktop, OrbStack, Colima, Rancher Desktop or Podman, Dory can import everything or a selection and then reports what it left out.

Docker Desktop requires a paid subscription at larger companies. Dory has no account, no cloud service and no commercial tier, and it adds Linux desktops to the same window. The project also promises no telemetry.

There is a command-line tool for the same operations, with JSON output and a read-only MCP mode so that coding agents can inspect the setup. Agents can also be given a sandboxed virtual machine with its own rules.

Dory needs an Apple silicon Mac with macOS 14 or later. Containers built for `linux/amd64` run through translation, but Intel Linux installers do not work. Version 0.4.5 is notarized, and its disk image is about 230 MB before any extra component.
