---
name: "Stackyard"
summary: "Lists the SDKs and toolchains on your Mac, shows which projects use each version and removes the ones nothing needs."
category: "Developer tools"
tags:
  - developer-utilities
  - cleanup
  - disk-usage
  - android
  - xcode
  - simulators
  - cross-platform
repository: "https://github.com/AqibJavedZeepalm/stackyard"
website: "https://aqibjaved.dev/apps/stackyard/"
license: "MIT"
licenseUrl: "https://github.com/AqibJavedZeepalm/stackyard/blob/main/LICENSE"
download: "https://github.com/AqibJavedZeepalm/stackyard/releases/latest"
macos: "12"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/AqibJavedZeepalm/stackyard"
  - "https://github.com/AqibJavedZeepalm/stackyard/blob/main/LICENSE"
  - "https://github.com/AqibJavedZeepalm/stackyard/releases/tag/v1.2.0"
  - "https://aqibjaved.dev/apps/stackyard/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/AqibJavedZeepalm/stackyard/releases/download/v1.2.0/Stackyard-1.2.0.dmg
    credit: Stackyard contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Stackyard scans your Mac for SDKs and toolchains and lists every version it finds, with its size and the projects that use it. On first launch it finds the folders where your projects live; you can add more. It then reads files such as `.fvmrc`, `.nvmrc`, `package.json`, `gradle-wrapper.properties` and `.python-version` to work out which project needs what.

Coverage includes Flutter through FVM, Node.js through nvm, fnm or Volta, the Android SDK and emulators, Xcode simulators and runtimes, Gradle, Java, Python, .NET and Rust. A sidebar entry appears only for the tools it finds.

- Problems such as a missing version, a `JAVA_HOME` pointing at a deleted folder or duplicate PATH entries come with a button that fixes them.
- Project cleanup lists rebuildable folders like `node_modules`, `build`, `.gradle` and `Pods`, with a one-click clean for projects untouched for months.
- The simulator page shows each iOS, watchOS, tvOS and visionOS simulator with its size and last start. It can start, erase or delete one, and shows which simulators still use each runtime.
- A tool catalogue installs SDK and CLI versions straight from each publisher and checks the published hash.

Removals go to the Trash by default, and Stackyard never edits a project's pinned versions. Closing the window leaves it in the menu bar, where it checks your setup daily or weekly. Version 1.2.0 is a notarized universal app for macOS 12 or later; a Windows version comes from the same Flutter code.
