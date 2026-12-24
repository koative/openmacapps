---
name: "Impactor"
summary: "Signs and installs IPA apps on an iPhone or iPad using your own Apple Account, without Xcode."
category: "Developer tools"
tags: ["ios", "iphone", "ipad", "code-signing", "cross-platform"]
repository: "https://github.com/claration/impactor"
website: "https://github.com/claration/impactor"
license: "MIT"
licenseUrl: "https://github.com/claration/impactor/blob/main/LICENSE"
download: "https://github.com/claration/impactor/releases"
arch: both
maintenance: "unmaintained"
maintenanceNote: "The repository is archived; its last change was in November 2026."
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
sources: ["https://github.com/claration/impactor", "https://github.com/claration/impactor/blob/main/LICENSE", "https://github.com/claration/impactor/releases"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/claration/impactor/blob/main/package/macos/Impactor.app/Contents/Resources/AppIcon.icns", "credit": "Impactor contributors (icon by Paige)", "license": "MIT; upstream project asset, trademarks retained"}]
---

When you want to put an IPA onto an iPhone or iPad without opening Xcode, Impactor handles the signing and install flow with your own Apple Account. It registers the device, creates a certificate, builds a provisioning profile, re-signs the binary, and installs it. It supports iOS 9.0 or later, includes a command-line tool called plumesign, and ships as a universal macOS download or via Homebrew.

Impactor also installs helpers like SideStore and LiveContainer, generates device-specific pairing files over USB, and exports P12 certificates. For advanced tweaks, it injects `.deb` and `.dylib` files, adds `.framework`, `.bundle`, and `.appex` directories, and can replace Cydia Substrate with ElleKit. It can also request extra entitlements such as `increased-memory-limit` for emulators and turn off App Store updates for apps fetched with ipatool.

Impactor uses your Apple Account to register devices, request certificates, and fetch provisioning profiles from Apple. Certificates last 365 days, and Impactor keeps the private signing key locally, so switching computers requires copying it over or generating a new one. With a free Apple Account, signed apps expire after seven days and app registrations are capped. The project was formerly called PlumeImpactor. Its GitHub repository is archived, so the project has ended and no more updates are expected.
