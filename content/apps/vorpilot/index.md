---
name: "VorPilot"
summary: "Manages Kubernetes clusters from the keyboard, with a resource graph, bulk actions, Helm, logs and port forwarding."
category: "Developer tools"
tags:
  - kubernetes
  - containers
  - developer-utilities
  - keyboard-shortcuts
  - cross-platform
alternativeTo:
  - lens
repository: https://github.com/vortilis/vorpilot
website: https://vortilis.com
license: "Apache-2.0"
licenseUrl: https://github.com/vortilis/vorpilot/blob/main/LICENSE
download: https://github.com/vortilis/vorpilot/releases/latest
macos: "12"
arch: both
notarized: true
freeDownload: true
homebrew: vortilis/tap/vorpilot
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/vortilis/vorpilot
  - https://github.com/vortilis/vorpilot/blob/main/LICENSE
  - https://github.com/vortilis/vorpilot/releases/tag/v0.17.0
  - https://vortilis.com
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/vortilis/vorpilot/releases/download/v0.17.0/vorpilot-darwin-arm64.dmg
    credit: VorPilot contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

VorPilot shows what is running in your Kubernetes clusters and lets you act on it mostly by keyboard. Type a colon and a kind, such as :pods, to jump to a list, then a slash to filter it.

It reads the kubeconfig files you already have and talks to the clusters directly, several at a time.

- A graph shows what a Deployment, Service or Pod depends on, colored by health.
- Workloads can be suspended and later brought back with their old replica counts. A whole namespace can go in one step.
- Scaling, restarts and image changes can be applied to hundreds of resources at once, with a progress line for each.
- Helm releases show their history and differences, and can be upgraded or rolled back.
- Logs, shells, port forwarding and a file browser for running containers are built in.

Lens covers the same ground, but its current desktop app is closed source and asks for a Lens ID. VorPilot needs no account and leans on keyboard commands in the style of k9s.

One key places a debug pod on a node with full privileges and the host's files attached. That is handy on a test cluster and worth care on a shared one. Everything the app does is limited by the rights in your kubeconfig.

The project also makes server editions for teams. The desktop app is separate and free. Disk images for Apple silicon and Intel need macOS 12 or later, and version 0.17.0 is notarized.
