---
name: "Lumovi"
summary: "Shows the health, usage and objects of your Kubernetes clusters, with logs, shells, Helm and undoable changes."
category: "Developer tools"
tags:
  - kubernetes
  - containers
  - monitoring
  - mcp
  - developer-utilities
  - cross-platform
alternativeTo:
  - lens
repository: "https://github.com/Lumovi/Lumovi"
website: "https://lumovi.dev"
license: "Apache-2.0"
licenseUrl: "https://github.com/Lumovi/Lumovi/blob/main/LICENSE"
download: "https://github.com/Lumovi/Lumovi/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
homebrew: "lumovi/tap/lumovi"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Lumovi/Lumovi"
  - "https://github.com/Lumovi/Lumovi/blob/main/LICENSE"
  - "https://github.com/Lumovi/Lumovi/releases/tag/v1.24.2"
  - "https://github.com/Lumovi/homebrew-tap"
  - "https://lumovi.dev"
  - "https://k8slens.dev"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Lumovi/Lumovi/blob/main/build/appx/Square310x310Logo.scale-200.png
    credit: Lumovi contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Lumovi opens every cluster in your kubeconfig and shows what is healthy, what is struggling and where capacity goes. It reads clusters from the same place kubectl does, credential plugins included, and needs neither kubectl nor Helm installed.

Each object gets a clear status such as Running, CrashLoopBackOff or Pending, and problems sort to the top. Live CPU and memory come from metrics-server, while Prometheus or VictoriaMetrics, when found, supply charts of up to a week. Right-sizing suggests requests per workload from that history.

- A map links gateways, services and workloads to their pods, ConfigMaps, Secrets, volumes and nodes.
- Custom resources appear through discovery, and plugins add views for cert-manager, Argo CD, Flux, Karpenter, Istio and others.
- Helm releases show values, revisions and diffs, and can be upgraded after a server-side dry run, rolled back or installed from Artifact Hub.
- Logs stream from one pod or every pod of a workload, with error and warning filters.
- Shells open in containers or on nodes, with debug containers and port forwarding.

Changes such as scaling, restarts, image updates, drains and YAML edits check your permissions first, show the matching `kubectl` command and can often be undone from their notification. Clusters can be set read-only. A built-in MCP server lets Claude Code, Cursor and other agents work on your clusters, asking you before they change anything unless you allow it.

Lens Desktop also reads your kubeconfig and shows workloads, logs and shells, but it is closed source and tied to a Lens ID account. Lumovi needs no account and can also run inside a cluster for a team to open in a browser.

The Mac app needs macOS 13 or later, with separate builds for Apple silicon and Intel. It is notarized and updates itself, and a cask in the project's own tap installs the same build.
