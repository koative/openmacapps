---
name: "Headlamp"
summary: "A Kubernetes dashboard from SIG UI that runs as a desktop app for browsing, editing and debugging clusters from your kubeconfig."
category: "Developer tools"
tags:
  - kubernetes
  - containers
  - development
  - cross-platform
alternativeTo:
  - lens
repository: https://github.com/kubernetes-sigs/headlamp
website: https://headlamp.dev
license: "Apache-2.0"
licenseUrl: https://github.com/kubernetes-sigs/headlamp/blob/main/LICENSE
download: https://headlamp.dev/docs/latest/installation/desktop/mac-installation
arch: both
homebrew: "headlamp"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/kubernetes-sigs/headlamp
  - https://github.com/kubernetes-sigs/headlamp/blob/main/LICENSE
  - https://headlamp.dev/docs/latest/installation/desktop/mac-installation
  - https://github.com/kubernetes-sigs/headlamp/releases
  - https://github.com/kubernetes-sigs/headlamp/blob/main/README.md
  - https://k8slens.dev/
assets:
  - path: ./assets/icon.png
    source: https://github.com/kubernetes-sigs/headlamp/blob/main/frontend/public/icon.icns
    credit: "Headlamp contributors"
    license: "Apache-2.0; upstream project asset, trademarks retained"
---

Headlamp shows what is running in your Kubernetes clusters and lets you change it without typing kubectl commands. The desktop app reads your kubeconfig, so clusters you have already set up are there to switch between.

From a resource page you can follow logs, open a shell in a container or edit the manifest in an editor with built-in documentation. Create, update and delete operations can be canceled. Plugins add further views and features, and official ones are published in a separate repository.

Permissions come from the cluster itself. Headlamp follows role-based access control, so it hides actions your credentials do not allow. It is developed under the Kubernetes SIG UI and is not tied to a particular cloud vendor.

Lens presents itself as a desktop IDE for Kubernetes. Headlamp can also be deployed inside a cluster and used as a web dashboard, which gives a team a shared address instead of an install on every laptop.

On a Mac, install it with Homebrew or from the disk images on GitHub, which come separately for Apple silicon and Intel. An app copied from a disk image does not upgrade itself, so you download each new version by hand. Homebrew can manage that for you. To use a kubeconfig outside the default location, or several files at once, see the desktop configuration options in the documentation.
