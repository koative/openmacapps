---
name: "ConfigForge"
summary: "Visual editor for SSH and Kubernetes config files, with a cf command for connecting to hosts and switching configs."
category: "Developer tools"
tags:
  - ssh
  - kubernetes
  - developer-utilities
repository: "https://github.com/samzong/ConfigForge"
website: "https://github.com/samzong/ConfigForge"
license: "MIT"
licenseUrl: "https://github.com/samzong/ConfigForge/blob/main/LICENSE"
download: "https://github.com/samzong/ConfigForge/releases/latest"
macos: "10.15"
arch: both
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/samzong/ConfigForge"
  - "https://github.com/samzong/ConfigForge/blob/main/LICENSE"
  - "https://github.com/samzong/ConfigForge/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/samzong/ConfigForge/main/ConfigForge/Assets.xcassets/AppIcon.appiconset/icon_512x512_2x.png"
    credit: "ConfigForge contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Edit your SSH host entries and Kubernetes cluster configs in a desktop window instead of hand-editing `~/.ssh/config` and `~/.kube/config`. ConfigForge keeps each kubeconfig file separate under `.kube/configs` so clusters do not get merged into one file. It also ships with a `cf` command-line tool for terminal workflows.

You can install it through the `samzong/tap` Homebrew tap, which adds `cf` to your PATH automatically, or download a DMG for Intel or Apple silicon Macs. If macOS refuses to open the app, the README instructs you to clear the quarantine attribute with `xattr -dr com.apple.quarantine /Applications/ConfigForge.app`.

- Reads existing host entries from `~/.ssh/config` automatically.
- Supports standard OpenSSH directives such as `HostName`, `User`, `Port`, `IdentityFile`, `ProxyJump`, and port forwarding.
- Manages multiple kubeconfig files separately in `.kube/configs` without merging clusters.
- Connects to hosts and switches configs from the terminal with the `cf` command.

ConfigForge requires macOS 10.15 or later and runs on both Intel and Apple silicon Macs. It works on your local SSH and Kubernetes configuration files and is licensed under the MIT License.
