---
name: "ContainerUtility"
summary: "Manages Apple's container CLI machines, containers, images, networks, and volumes from a SwiftUI app and menu bar extra."
category: "Developer tools"
tags:
  - containers
  - menu-bar
  - virtualization
repository: "https://github.com/erdaltoprak/ContainerUtility"
website: "https://github.com/erdaltoprak/ContainerUtility"
license: "Apache-2.0"
licenseUrl: "https://github.com/erdaltoprak/ContainerUtility/blob/main/LICENSE.md"
download: "https://github.com/erdaltoprak/ContainerUtility/releases/latest"
macos: "26.2"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/erdaltoprak/ContainerUtility"
  - "https://github.com/erdaltoprak/ContainerUtility/blob/main/LICENSE.md"
  - "https://github.com/erdaltoprak/ContainerUtility/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/erdaltoprak/ContainerUtility/main/ContainerUtility/ContainerUtility/Assets.xcassets/AppIcon.appiconset/icon-composer-iOS-Default-1024x1024%401x.png"
    credit: "ContainerUtility contributors"
    license: "Apache-2.0; upstream app icon, trademarks retained"
---

Keep Apple's `container` runtime reachable from the menu bar, then open a full workspace when you need to manage machines, containers, images, networks, or volumes. On first launch, onboarding sets up the app and optional login-item behavior, and a runtime dashboard runs preflight and compatibility checks.

- Manage `container machine` lifecycles, including create, configure, inspect, logs, set-default, run, stop, and delete.
- Inspect containers with logs, stats, exec, file copy, and filesystem export.
- Pull, build, tag, push, import, export, and clean up images alongside builder status and controls.
- Review networks and volumes with usage relationships, network pruning, and DNS helpers, plus registry sessions that pass passwords on stdin.
- Monitor queued, running, failed, and completed jobs in the activity center, and export redacted diagnostics bundles.

ContainerUtility requires macOS 26.2 or later and Apple's `container` CLI 1.0.0 or newer in the 1.x line on `PATH`. Confirm that `container --version` and `container system version --format json` work in Terminal before launching. Custom kernel and nested virtualization controls appear only when your installed CLI advertises support.

Release builds install as a ZIP or via Homebrew (after tapping and trusting `erdaltoprak/tap`) and update through Sparkle. Update status stays visible in the main toolbar, menu bar dashboard, and Settings > About. It ships as a menu bar utility, so the Dock icon can hide when you return to menu-bar-only mode. The build is notarized, so macOS opens it normally.
