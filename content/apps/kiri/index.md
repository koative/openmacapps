---
name: "Kiri"
summary: "Runs Docker images, Compose projects and a small Kubernetes cluster in a lightweight Linux VM, with a window and a menu bar item."
category: "Developer tools"
tags:
  - containers
  - docker
  - kubernetes
  - virtualization
  - menu-bar
  - cross-platform
alternativeTo: ["docker-desktop"]
repository: "https://github.com/libracoder/kiri"
website: "https://runkiri.com"
license: "Apache-2.0"
licenseUrl: "https://github.com/libracoder/kiri/blob/main/LICENSE"
download: "https://github.com/libracoder/kiri/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
homebrew: "libracoder/kiri/kiri"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/libracoder/kiri"
  - "https://github.com/libracoder/kiri/blob/main/LICENSE"
  - "https://github.com/libracoder/kiri/releases/tag/v0.3.0"
  - "https://github.com/libracoder/kiri/blob/main/docs/features.md"
  - "https://github.com/libracoder/homebrew-kiri/blob/main/Casks/kiri.rb"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Kiri listing Docker containers and Compose groups with their ports, sizes and action buttons."
    source: "https://github.com/libracoder/kiri/blob/140d5bc103575a338fefd47460fa82fea7608b07/docs/images/kiri-window.png"
    credit: "Kiri contributors"
assets:
  - path: ./assets/icon.png
    source: https://github.com/libracoder/kiri/blob/main/brand/icon/png/kiri-app-icon-1024.png
    credit: Kiri contributors
    license: Apache-2.0; upstream app icon, trademarks retained
  - path: ./assets/screenshot.webp
    source: "https://github.com/libracoder/kiri/blob/140d5bc103575a338fefd47460fa82fea7608b07/docs/images/kiri-window.png"
    credit: "Kiri contributors"
    license: "Apache-2.0 (repository license); upstream README screenshot, trademarks retained"
icon: ./assets/icon.png
---

Kiri runs Linux containers on the Mac and answers the Docker Engine API, so the `docker` command, Compose and buildx you already use keep working once you switch to the `kiri` context it creates on first launch. Its window lists containers, images, volumes and networks, and each container opens with live logs, a shell and its files. A menu bar item shows what is running.

Docker Desktop is the product Kiri sets out to replace. The real difference is underneath: Kiri boots one small VM whose own Rust agent starts containers directly, without dockerd or runc, and the VM sleeps after a minute of idle time.

- Every container gets a local address such as `name.kiri.local`, with HTTPS from Kiri's own certificate authority.
- `kiri k8s start` brings up a single-node k3s cluster as a kubectl context.
- `kiri machine create` makes a Linux machine with your user and home folder.
- `kiri share` publishes a local port or container on a public link.
- `kiri import` copies images, volumes and containers over from Docker Desktop or OrbStack.

Amd64 images run through Rosetta on Apple silicon, and USB device passthrough is in beta. The window is translated into 42 languages. The project is young: version 0.3.0 came out a month after the repository opened.

Kiri needs macOS 14 or later. There are separate notarized downloads for Apple silicon and Intel, and the project's Homebrew tap installs the app.
