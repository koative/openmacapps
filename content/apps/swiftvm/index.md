---
name: "SwiftVM"
summary: "Runs macOS, Linux and Windows 11 Arm virtual machines on Apple silicon Macs, from a menu bar app or a CLI."
category: "Developer tools"
tags:
  - virtual-machines
  - virtualization
  - apple-silicon
alternativeTo:
  - parallels-desktop
  - vmware-fusion
  - boot-camp
repository: "https://github.com/swiftvm-app/swiftvm"
website: "https://swiftvm.app"
license: "Apache-2.0"
licenseUrl: "https://github.com/swiftvm-app/swiftvm/blob/main/LICENSE"
download: "https://github.com/swiftvm-app/swiftvm/releases"
macos: "26"
notarized: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/swiftvm-app/swiftvm"
  - "https://github.com/swiftvm-app/swiftvm/blob/main/LICENSE"
  - "https://github.com/swiftvm-app/swiftvm/releases"
  - "https://swiftvm.app"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/swiftvm-app/swiftvm/releases/download/v1.9.0/SwiftVM-1.9.0.dmg"
    credit: "SwiftVM contributors"
    license: "Apache-2.0; upstream app icon taken from the notarized SwiftVM 1.9.0 app bundle, trademarks retained"
---

Start a macOS, Linux, or Windows 11 virtual machine from the menu bar or the swiftvm command line without clicking through OS installers. macOS guests set themselves up. Linux guests come from cloud images or install a GNOME, KDE Plasma, Xfce, or Cinnamon desktop themselves. Windows 11 downloads from Microsoft with drivers configured. You can add custom setup steps in one script file.

SwiftVM requires an Apple silicon Mac running macOS 26 or newer. Windows support is limited to Windows 11 for Arm. The download is signed and notarized by Apple.

For daily testing, it offers APFS-backed snapshots and duplicates that share unchanged disk blocks, reusable templates, suspend and resume, and SSH access. You also get shared folders, clipboard sharing, port forwarding, USB devices, and disk images. Templates can run a repository's GitHub Actions jobs in fresh copies, and list and info commands output JSON.

Scripts and AI agents can control a guest through swiftvm or its built-in MCP server, seeing the desktop even at login screens, running commands, and copying files. Creating Windows or Linux guests fetches images from Microsoft or cloud sources. Unlike Parallels Desktop, SwiftVM is open source under the Apache-2.0 license.
