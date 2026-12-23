---
name: "App Anatomy"
summary: "Looks inside installed apps and unopened downloads: components, signatures, entitlements and connections."
category: "Developer tools"
tags:
  - "inspection"
  - "code-signing"
  - "security"
  - "uninstaller"
  - "developer-utilities"
repository: "https://github.com/laszlo-farkas/app-anatomy"
website: "https://laszlo-farkas.com/apps/app-anatomy/"
license: "BSD-3-Clause"
licenseUrl: "https://github.com/laszlo-farkas/app-anatomy/blob/main/LICENSE"
download: "https://github.com/laszlo-farkas/app-anatomy/releases/latest"
freeDownload: true
macos: "26"
arch: "both"
notarized: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/laszlo-farkas/app-anatomy"
  - "https://github.com/laszlo-farkas/app-anatomy/releases/tag/v0.1.3"
  - "https://laszlo-farkas.com/apps/app-anatomy/"
  - "https://github.com/laszlo-farkas/app-anatomy/blob/main/README.md"
  - "https://github.com/laszlo-farkas/app-anatomy/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/laszlo-farkas/app-anatomy/blob/main/AppAnatomy/Assets.xcassets/AppIcon.appiconset/icon-512@1x.png", "credit": "App Anatomy contributors", "license": "BSD-3-Clause; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Drop a ZIP, PKG or DMG into App Anatomy before you install it and you can read what is inside without running any of it. The same views open for apps you already have: executables, frameworks, extensions, entitlements, signature and declared privacy practices.

A graph shows how the parts relate, and each line carries the evidence for it. For an app that is running, separate views list its processes, open files and network connections. Where macOS hides something, the view marks a gap instead of guessing.

- Disk images are mounted read-only and detached after inspection.
- Packages are expanded in private storage, and their installer scripts are shown as text, never executed.
- A Quick Look extension adds a short report when you press Space on a download in Finder.
- The Uninstall view lists related files with the reason for each, and moves only what you choose to the Trash.
- A companion command exports reports as JSON or Markdown.

Treat the result as evidence, not a verdict. It does not scan for malware. A VirusTotal page can be opened after you confirm, using only the file's fingerprint. Deep inspection stops at ZIP files of 256 MB and does not cover encrypted disk images or ones with a license prompt.

You must accept terms of use at first launch. The app checks for updates when it opens unless you turn that off, and installs one only when you say so. Version 0.1.3 is universal, signed and notarized, and needs macOS 26 or later.
