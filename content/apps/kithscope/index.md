---
name: "Kithscope"
summary: "Browses Kubernetes clusters, sorts Pods by memory, CPU or restarts, and reads the logs of a container's previous run."
category: "Developer tools"
tags:
  - kubernetes
  - containers
  - monitoring
  - logs
  - cross-platform
alternativeTo:
  - lens
repository: "https://github.com/zchen654/kithscope"
website: "https://zchen654.github.io/kithscope/"
license: "Apache-2.0"
licenseUrl: "https://github.com/zchen654/kithscope/blob/v0.2.0/LICENSE"
download: "https://github.com/zchen654/kithscope/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/zchen654/kithscope"
  - "https://github.com/zchen654/kithscope/blob/v0.2.0/LICENSE"
  - "https://github.com/zchen654/kithscope/releases/tag/v0.2.0"
  - "https://github.com/zchen654/kithscope/blob/v0.2.0/docs/decisions/0011-remembered-plugin-approvals.md"
  - "https://github.com/zchen654/kithscope/blob/v0.2.0/docs/decisions/0017-cloud-connections.md"
  - "https://zchen654.github.io/kithscope/guides/pod-memory/"
  - "https://github.com/koative/openmacapps/issues/154"
screenshots:
  - src: ./assets/screenshot.png
    alt: "Kithscope listing Pods that need attention, with the inspector open on a crashing Pod that shows its restarts, usage and limits."
    source: https://github.com/zchen654/kithscope/blob/048167c1c019a23d7ccb56a23bca47da6148204d/docs/media/inspector.png
    credit: Kithscope contributors
assets:
  - path: ./assets/screenshot.png
    source: https://github.com/zchen654/kithscope/blob/048167c1c019a23d7ccb56a23bca47da6148204d/docs/media/inspector.png
    credit: Kithscope contributors
    license: Apache-2.0
  - path: ./assets/icon.png
    source: https://github.com/zchen654/kithscope/blob/048167c1c019a23d7ccb56a23bca47da6148204d/native/assets/app-icon/Kithscope.png
    credit: Kithscope contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Import a kubeconfig or drop one onto the window, and Kithscope lists what runs in that Kubernetes cluster. Click Memory, CPU or Restarts to put the Pods with the highest values first across every namespace you can read. Selecting a Pod opens an inspector that says why it needs attention, with each container's usage next to its request and limit.

From there you can:

- read current and previous logs, and search them with regular expressions while they stream
- open a shell in a container or forward a port
- edit YAML, scale, restart or roll back, after reviewing the API server's dry-run result
- inspect, install, upgrade and roll back Helm releases, using a Helm program you select
- view Argo CD and Flux resources

Like Lens, it works from your kubeconfig, but it needs no account of its own. Secret values stay hidden until you reveal them. Kubeconfig entries that call a helper program run it only after you approve the command. The project's specification says the app sends no telemetry by default. It does look for a new version each time it opens.

Usage figures need a metrics provider in the cluster, such as Metrics Server. A kubeconfig with its own certificate or token connects directly. Finding clusters on AWS, Azure or Google Cloud goes through that provider's command-line tool, which you install separately. Browser sign-in is experimental, and Google and Microsoft require you to register your own client for it.

The first release came out in November 2026, and version 0.2.0 needs macOS 14 or later on Apple silicon. The DMG is notarized. Windows and Ubuntu builds exist but are marked experimental.
