---
name: "MenuHelper"
summary: "Finder extension that adds a configurable right-click menu for opening selected files and folders in chosen apps."
category: "Utilities"
tags:
  - finder
  - launcher
  - customization
repository: "https://github.com/Kyle-Ye/MenuHelper"
website: "https://github.com/Kyle-Ye/MenuHelper"
license: "FSL-1.1-MIT"
sourceAvailability: "source-available"
licenseNotes: "Functional Source License 1.1: you may use, change and share the code for any purpose except a competing product or service. Each release converts to the MIT license two years after publication."
licenseUrl: "https://github.com/Kyle-Ye/MenuHelper/blob/main/LICENSE.txt"
download: "https://github.com/Kyle-Ye/MenuHelper/releases/latest"
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Kyle-Ye/MenuHelper"
  - "https://github.com/Kyle-Ye/MenuHelper/blob/main/LICENSE.txt"
  - "https://github.com/Kyle-Ye/MenuHelper/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Kyle-Ye/MenuHelper/main/MenuHelper/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x%402x.png"
    credit: "Kyle-Ye"
    license: "FSL-1.1-MIT (repository); upstream app icon, trademarks retained"
---

Right-click a file or folder in Finder to send it straight to an app you chose earlier. MenuHelper works as a Finder Sync extension paired with a SwiftUI configuration app where you add the apps that appear in that custom menu.

The latest release fixes a macOS 15 issue by removing sandbox-related functions and temporarily requesting read-only permission for the root directory `/`. Because the developer had no time to resolve sandbox bugs, this build runs without the usual app sandbox.

You can grab the zip archive from GitHub Releases, install the Mac App Store edition, or join the TestFlight beta. Report user issues on the separate MenuHelperApp repository and developer issues on the MenuHelper repository. The project is distributed under the FSL-1.1-MIT license, and the README directs readers to the repository license file for full terms.
