---
name: "JET Pilot"
summary: "A desktop Kubernetes client for browsing clusters, inspecting workloads, reading logs and managing Helm charts."
category: "Developer tools"
tags:
  - kubernetes
  - containers
  - cross-platform
alternativeTo:
  - lens
repository: "https://github.com/unxsist/jet-pilot"
website: "https://www.jet-pilot.app"
license: "MIT"
licenseUrl: "https://github.com/unxsist/jet-pilot/blob/main/LICENSE"
download: "https://github.com/unxsist/jet-pilot/releases/latest"
arch: both
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - "https://github.com/unxsist/jet-pilot"
  - "https://github.com/unxsist/jet-pilot/blob/main/LICENSE"
  - "https://github.com/unxsist/jet-pilot/releases/latest"
  - "https://www.jet-pilot.app"
assets:
  - path: ./assets/icon.png
    source: "https://raw.githubusercontent.com/unxsist/jet-pilot/main/src-tauri/icons/icon.png"
    credit: "unxsist and JET Pilot contributors"
    license: "MIT repository asset; app name and icon retained by unxsist and JET Pilot contributors"
---

Press `Cmd+K` to jump between Kubernetes contexts, namespaces, and resources, or use the mouse across split views and detached windows. You can also launch a local terminal preconfigured for the current context without modifying your own kubeconfig.

- Gather clusters from every kubeconfig and supported cloud account in one hub, keeping credentials in your system keychain.
- Protect production clusters with typed confirmation before destructive actions, and lock read-only clusters against edits.
- Inspect multi-pod logs with JSON parsing, open container shells, edit objects in YAML, and keep port forwards attached across rollouts.
- Track Flux and Argo CD GitOps status, review RBAC access, and install, upgrade, or roll back Helm releases.
- Pass an object or failure to your own CLI AI agent in a terminal pinned to that cluster, without storing API keys in the app.

JET Pilot uses `kubectl` for some tasks and `helm` to install, upgrade, or roll back charts, and can download both with checksum verification. Unlike Lens, it is MIT-licensed, needs no account, and sends no telemetry.

Builds target Apple silicon and Intel and update automatically. Because the app is not notarized by Apple, direct DMG installs need `xattr -dr com.apple.quarantine "/Applications/JET Pilot.app"` once. The Homebrew tap `unxsist/tap/jet-pilot` clears that flag; the app left Homebrew's main cask repository.
