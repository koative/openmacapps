---
name: "Freelens"
summary: "A desktop interface for Kubernetes clusters, with views for workloads, logs, shells and resource editing."
category: "Developer tools"
tags: ["kubernetes", "containers", "monitoring", "development", "cross-platform"]
alternativeTo: ["lens"]
repository: "https://github.com/freelensapp/freelens"
website: "https://freelens.app"
license: "MIT"
licenseUrl: "https://github.com/freelensapp/freelens/blob/main/LICENSE"
download: "https://github.com/freelensapp/freelens/releases"
macos: "13"
arch: both
homebrew: "freelens"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
sources: ["https://github.com/freelensapp/freelens", "https://github.com/freelensapp/freelens/blob/main/LICENSE", "https://github.com/freelensapp/freelens/releases"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/freelensapp/freelens/blob/main/freelens/build/icon.icns", "credit": "Freelens Authors", "license": "MIT; upstream project asset, trademarks retained"}]
---

Switch between Kubernetes clusters with color-coded windows so a production context never looks like a test one. Freelens opens as a standalone desktop client for managing cluster workloads, nodes, storage, and extensions without living in a terminal.

- Install, update, and remove extensions in one click from the built-in marketplace, which verifies the marketplace list's Sigstore signature and each version's sha256 digest.
- Inspect Pods, containers, workloads, storage, VolumeAttachments, and CertificateSigningRequests with details covering Kubernetes up to 1.38.
- Page through large cluster lists without freezing, jump to pages using `kubectl` short names in the command palette, and keep back and forward history inside the active cluster.
- Assign a separate `kubectl` and `helm` binary per cluster, view node images, and cordon or drain nodes without opening a shell.
- Forked from Open Lens, Freelens carries forward the open-source line of Lens Desktop under the MIT license.

Freelens requires macOS 13 or later and ships PKG and DMG downloads for both Apple silicon and Intel Macs. Packages are built on macOS 15. You can also install it with Homebrew.

For clusters older than Kubernetes 1.22, Freelens falls back to a bundled `kubectl` that may not behave properly, though you can choose a different binary in Preferences.
