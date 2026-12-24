---
name: "ClearanceKit"
summary: "Blocks processes from protected files unless a rule tied to their code-signing identity allows access."
category: "Privacy & security"
tags:
  - security
  - privacy
  - files
repository: https://github.com/craigjbass/clearancekit
website: https://craigjbass.github.io/clearancekit/
license: "MIT"
licenseUrl: https://github.com/craigjbass/clearancekit/blob/main/LICENSE.md
download: https://github.com/craigjbass/clearancekit/releases
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/craigjbass/clearancekit
  - https://github.com/craigjbass/clearancekit/blob/main/LICENSE.md
  - https://github.com/craigjbass/clearancekit/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/craigjbass/clearancekit/main/clearancekit/Assets.xcassets/AppIcon.appiconset/icon_256x256.png
    credit: "Craig J. Bass"
    license: "MIT; upstream app icon, trademarks retained"
---

Running `npm install`, `pip install`, or `brew upgrade` executes native code with your full user permissions, exposing SSH keys, cloud tokens, and browser cookies. ClearanceKit places Apple's Endpoint Security API in front of protected paths and blocks any process without an explicit allow rule.

- Rules match a binary's cryptographic Team ID and Signing ID, not paths or hashes, so policies survive updates and reject trojanized replacements.
- Jail rules restrict a jailed process to allowed path prefixes and deny anything outside them, regardless of other rules.
- Denied events show up in the SwiftUI app for live review and policy creation without config files, alongside built-in CEL presets.
- A tamper-resistance client blocks signal and suspend attacks against the `opfilter` system extension itself.

First launch requires activating the system extension and granting Full Disk Access. Unlike tools that lock down binary execution, ClearanceKit controls file access only, and can restrict rules by process ancestry. By default, `opfilter` logs denied attempts to the unified log while hiding file paths, process paths, and user names.

ClearanceKit ships with no auto-updater and zero third-party dependencies, so you check GitHub Releases manually for updates. Building from source requires Xcode 26+ and an Apple Developer account.
