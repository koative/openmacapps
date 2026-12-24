---
name: "KubeContext"
summary: "Switches Kubernetes contexts from the menu bar and manages kubeconfig entries, namespaces and colors."
category: "Developer tools"
tags:
  - kubernetes
  - menu-bar
repository: https://github.com/turkenh/KubeContext
website: https://github.com/turkenh/KubeContext
license: "Apache-2.0"
licenseUrl: https://github.com/turkenh/KubeContext/blob/master/LICENSE
download: https://github.com/turkenh/KubeContext/releases/latest
macos: "11.1"
arch: both
notarized: true
freeDownload: true
homebrew: "kubecontext"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/turkenh/KubeContext
  - https://github.com/turkenh/KubeContext/blob/master/LICENSE
  - https://github.com/turkenh/KubeContext/releases/latest
  - https://formulae.brew.sh/cask/kubecontext
  - https://github.com/turkenh/KubeContext/blob/master/README.md
  - https://github.com/turkenh/KubeContext/releases/tag/v2.0.1
  - https://github.com/turkenh/KubeContext/commits/master
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/turkenh/KubeContext/master/KubeContext/Assets.xcassets/AppIcon.appiconset/icon_256@1x.png
    credit: "Hasan Turken"
    license: "Apache-2.0 repository asset; name and icon retained by Hasan Turken"
---

Switch between Kubernetes clusters from the menu bar, with the name of the active context always in view. You can give each context its own color, which makes it harder to run a command against production by mistake.

A management window renames contexts and sets the default namespace of each one. Contexts can be imported from other kubeconfig files or exported to them, which helps when you share a setup or split one large file. The app also reads the extension objects that minikube adds to kubeconfig files.

How you install it matters. The builds on GitHub and Homebrew include every feature at no cost, while the Mac App Store version sells the pro features as in-app purchases.

The latest release, v2.0.1, came out in October 2021, though the repository received a parsing fix in February 2025. Its ZIP holds a universal app for Apple silicon and Intel that needs macOS 11.1 or later. That build is signed with a Developer ID and notarized, and the app inside reports version 2.0.2.
