---
name: "Container Desktop"
summary: "Docker Desktop-style SwiftUI app for managing containers, images, volumes, networks and machines through Apple's container CLI."
category: "Developer tools"
tags:
  - containers
  - docker
  - virtualization
alternativeTo:
  - docker-desktop
repository: "https://github.com/sembsa/ContainerDesktop"
website: "https://sembsa.github.io/ContainerDesktop/"
license: "MIT"
licenseUrl: "https://github.com/sembsa/ContainerDesktop/blob/main/LICENSE"
download: "https://github.com/sembsa/ContainerDesktop/releases/latest"
macos: "26"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/sembsa/ContainerDesktop"
  - "https://github.com/sembsa/ContainerDesktop/blob/main/LICENSE"
  - "https://github.com/sembsa/ContainerDesktop/releases/latest"
  - "https://sembsa.github.io/ContainerDesktop/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/sembsa/ContainerDesktop/main/ContainerGUI/Resources/Assets.xcassets/AppIcon.appiconset/icon_1024.png"
    credit: "Sebastian Trześniewski"
    license: "MIT; upstream app icon, trademarks retained"
---

Manage containers, images, volumes, networks, and machines in a window instead of Terminal. Every action runs Apple's `container` CLI and parses its JSON output, offering an MIT-licensed graphical front end instead of Docker Desktop.

- Inspect containers as cards or rows, with live statistics, color-coded logs, a file browser, and an embedded terminal.
- Set ports, mounts, environment variables, and resources in the Run dialog, or paste a `docker-compose.yml` to launch grouped stacks.
- Manage local Kubernetes clusters and Helm releases with an app-managed kubeconfig readable only by your account; `~/.kube/config` stays untouched.
- Connect AI agents through the bundled `cd-mcp` server. Agent control of virtual machines stays off by default.
- Check CPU, memory, and running virtual machines in the menu bar popover, and start or stop containers in one click.

Container Desktop requires macOS 26 (Tahoe) on Apple silicon and Apple's `container` CLI at `/usr/local/bin/container` (configurable in Settings). Local Kubernetes needs `container` 1.2.1 or newer, and experimental Windows 11 ARM64 or Ubuntu 24.04 virtual machines require QEMU. Building with SSH forwarding recreates the builder and aborts other active builds.

Releases are not notarized, so allow the first launch in System Settings > Privacy & Security. Update checks send a random install ID, app version, and macOS version; turn off that telemetry under Settings > Privacy > Anonymous statistics while keeping updates enabled.
