---
name: "VirtualBuddy"
summary: "Creates macOS and Linux virtual machines on Apple silicon Macs, with a catalog of installers including betas."
category: "Developer tools"
tags:
  - virtual-machines
  - virtualization
  - testing
alternativeTo:
  - parallels-desktop
repository: "https://github.com/insidegui/VirtualBuddy"
website: "https://github.com/insidegui/VirtualBuddy"
license: "BSD-2-Clause"
licenseUrl: "https://github.com/insidegui/VirtualBuddy/blob/main/LICENSE"
download: "https://github.com/insidegui/VirtualBuddy/releases/latest"
macos: "14"
arch: apple-silicon
freeDownload: true
homebrew: "virtualbuddy"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - "https://github.com/insidegui/VirtualBuddy"
  - "https://github.com/insidegui/VirtualBuddy/blob/main/LICENSE"
  - "https://github.com/insidegui/VirtualBuddy/releases/latest"
  - "https://formulae.brew.sh/cask/virtualbuddy"
  - "https://github.com/insidegui/VirtualBuddy/blob/main/README.md"
  - "https://github.com/insidegui/VirtualBuddy/releases/tag/2.2.1"
  - "https://www.parallels.com/products/desktop/"
assets:
  - path: ./assets/icon.png
    source: "https://raw.githubusercontent.com/insidegui/VirtualBuddy/main/VirtualBuddy/Assets.xcassets/AppIcon-Default.appiconset/icon_512x512.png"
    credit: "Guilherme Rambo"
    license: "BSD-2-Clause repository asset; app name and icon retained by Guilherme Rambo"
---

Click the plus button in VirtualBuddy, choose a macOS or Linux version from the catalog, and it downloads the installer and creates the virtual machine. You can also supply your own IPSW restore image or an ARM64 Linux ISO. The main use is testing an app on an older macOS, or trying a beta without upgrading your Mac.

- Set CPU cores, memory, storage, displays and networking per machine.
- Share folders with guests on macOS 13 or later.
- Install the guest app on macOS 14 or later guests to share the clipboard.
- Save a running session and resume it, or duplicate a machine as a restore point.
- Script machines from Terminal with `vbctl`.

On a host and guest that both run macOS 27, you can also connect USB devices and skip Setup Assistant. The 2.3 betas add Xcode debugging inside a guest and shared base images.

Parallels Desktop is mostly used to run Windows. VirtualBuddy does not: its guests are macOS 12 or later and ARM64 Linux.

The host needs Apple silicon and macOS 14 Sonoma or later. Downloads are on GitHub and in the Homebrew cask. The app is free, and you can optionally buy it on Gumroad or sponsor the developer to support the work.
