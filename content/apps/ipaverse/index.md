---
name: "ipaverse"
summary: "Searches, downloads, inspects, and re-signs App Store packages, then installs compatible IPAs on iPhones or iPads."
category: "Developer tools"
tags:
  - iphone
  - ipad
  - code-signing
  - inspection
  - downloads
repository: https://github.com/bahattinkoc/ipaverse
website: https://github.com/bahattinkoc/ipaverse
license: "MIT AND GPL-2.0 AND LGPL-2.1-or-later"
licenseUrl: https://github.com/bahattinkoc/ipaverse/blob/main/LICENSE
download: https://github.com/bahattinkoc/ipaverse/releases
macos: "14.6"
arch: apple-silicon
freeDownload: true
homebrew: "ipaverse"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/bahattinkoc/ipaverse
  - https://github.com/bahattinkoc/ipaverse/blob/main/LICENSE
  - https://github.com/bahattinkoc/ipaverse#license
  - https://github.com/bahattinkoc/ipaverse/releases
  - https://formulae.brew.sh/cask/ipaverse
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/bahattinkoc/ipaverse/main/ipaverse/ipaverse/Assets.xcassets/AppIcon.appiconset/Untitled-macOS-Default-1024x1024@1x.png
    credit: "Bahattin Koç (baaddin)"
    license: "MIT (repository license); upstream project asset"
---

Sign in with an Apple Account to search App Store catalogs for iOS, iPadOS, macOS, tvOS, and visionOS and save packages locally. You can manage multiple accounts, switch storefronts, browse version history, and queue downloads with retries after a restart. App Store downloads normally stay FairPlay-encrypted and tied to their Apple Account; ipaverse can acquire licenses for free apps, while paid apps must already be licensed to the active account.

For self-built, DRM-free, or lawfully decrypted IPAs, ipaverse compares builds with diffs, edits files and properties, and re-signs packages with your certificate and provisioning profile. Compatible IPAs install to an iPhone or iPad over USB or Wi-Fi, though Wi-Fi requires prior USB pairing and Connect via network enabled in Xcode's Devices window.

- Security-testing features, including Frida Gadget injection, static analysis, and Objective-C class browsing, stay disabled behind an Evil Mode toolbar toggle.
- It requires an Apple Silicon Mac on macOS 14.6 or later, and installs via Homebrew or by building in Xcode.
- Sign-in uses macOS AOSKit first and falls back to SideStore's Anisette V3 service unless restricted to your Mac in Settings.
- Account credentials stay in macOS Keychain, and your password is kept only when Remember Me is enabled.

Extraction, patching, signing, and static analysis run locally without uploading IPAs, certificates, or profiles. The developer says there is no analytics or telemetry backend; GitHub is contacted only for explicit updates or SHA-256-verified Frida downloads. Distributed builds include GPL-2.0 and LGPL-2.1-or-later components with the MIT source.
