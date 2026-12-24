---
name: "Profisor"
summary: "Menu bar viewer for local provisioning profiles that flags expired ones and applies a matching profile to the Xcode project."
category: "Developer tools"
tags:
  - menu-bar
  - developer-utilities
  - xcode
  - native
repository: "https://github.com/yefga/Profisor"
website: "https://github.com/yefga/Profisor"
license: "MIT"
licenseUrl: "https://github.com/yefga/Profisor/blob/main/LICENSE"
download: "https://github.com/yefga/Profisor/releases"
macos: "12"
arch: both
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/yefga/Profisor"
  - "https://github.com/yefga/Profisor/blob/main/LICENSE"
  - "https://github.com/yefga/Profisor/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/yefga/Profisor/blob/main/Profisor/Resources/Assets.xcassets/AppIcon.appiconset/AppIcon-mac-512x512@1x.png"
    credit: "Yefga Torra"
    license: "MIT; upstream app icon, trademarks retained"
---

When Xcode signing fails because a provisioning profile expired or stopped matching your bundle ID, Profisor lets you check local `.mobileprovision` files from the menu bar instead of digging through project settings.

- Lists every local `.mobileprovision` file and ranks each one against the current Xcode project's bundle ID and team with match badges.
- Flags expired and soon-to-expire profiles before they trigger signing failures.
- Applies a chosen profile to the Xcode project, with a confirmation sheet before risky changes and a one-click revert.
- Copies a profile's name, UUID, bundle ID, team ID, or file path for Tuist, XcodeGen, or manual signing.
- Moves unwanted profiles to the Trash with a swipe or right-click.

Profisor requires macOS 12 Monterey or later and runs on both Apple silicon and Intel Macs. You can also install it via Homebrew from `yefga/tap`. The latest release notes say the v1.0 build is signed with a Developer ID and notarized by Apple, so it launches without Gatekeeper warnings.

All scanning and matching stay on your Mac. The developer says Profisor never uploads project or profile data, never stores Apple Developer credentials, and makes no network requests.
