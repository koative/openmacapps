---
name: "ProvisionQL"
summary: "Shows what is inside iOS app archives and provisioning profiles, in Quick Look or in its own inspector window."
category: "Developer tools"
tags:
  - quick-look
  - ios
  - inspection
  - xcode
  - drag-and-drop
repository: "https://github.com/ealeksandrov/ProvisionQL"
website: "https://github.com/ealeksandrov/ProvisionQL"
license: "MIT"
licenseUrl: "https://github.com/ealeksandrov/ProvisionQL/blob/main/LICENSE.md"
download: "https://github.com/ealeksandrov/ProvisionQL/releases/latest"
macos: "15"
arch: both
notarized: true
freeDownload: true
homebrew: "provisionql"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/ealeksandrov/ProvisionQL"
  - "https://github.com/ealeksandrov/ProvisionQL/blob/main/LICENSE.md"
  - "https://github.com/ealeksandrov/ProvisionQL/releases/tag/2.0.0"
assets:
  - path: ./assets/icon.png
    source: https://github.com/ealeksandrov/ProvisionQL/releases/download/2.0.0/ProvisionQL.dmg
    credit: ProvisionQL contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Select an `.ipa` file in Finder, press Space, and ProvisionQL shows what the archive contains without unpacking it. The preview lists the bundle details, the icon, the entitlements and the provisioning profile embedded in the app.

Provisioning profiles get their own preview. It names the profile type and platform, shows whether the signature is valid, and lists the certificates, devices and entitlements. That answers the usual signing questions, such as whether a test device is covered, from a Finder window.

The supported files are:

- `.ipa` and `.tipa` app packages for iOS, tvOS, watchOS and visionOS
- `.xcarchive` archives from Xcode, including Mac ones
- `.appex` app extensions
- `.mobileprovision` and `.provisionprofile` profiles for iOS and macOS

Finder also draws thumbnails for archives and profiles. Version 2 added a full inspector: drop a file on the app's window, or choose Open With, to read the same details outside Quick Look. A damaged file produces an error message in the preview instead of a blank panel.

Open the app once after installing it, because that registers the Quick Look extensions. If previews still do not appear, turn them on in System Settings under Login Items & Extensions. A toolbar button takes you there.

ProvisionQL runs in the App Sandbox with read-only access to files you choose. Version 2.0.0 is notarized by Apple, runs on Apple silicon and Intel, and needs macOS 15 or later.
