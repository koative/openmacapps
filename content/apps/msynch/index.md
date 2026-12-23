---
name: "mSYNCH"
summary: "Keeps folders in sync between a Mac and an Android tablet over the local network, without a cloud server."
category: "Utilities"
tags: ["file-sync", "peer-to-peer", "android", "menu-bar"]
repository: "https://github.com/starbudweiser/mSYNCH"
website: "https://github.com/starbudweiser/mSYNCH"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mSYNCH/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mSYNCH/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources: ["https://github.com/starbudweiser/mSYNCH", "https://github.com/starbudweiser/mSYNCH/blob/main/LICENSE", "https://github.com/starbudweiser/mSYNCH/releases/tag/v1.0.2", "https://github.com/starbudweiser/mSYNCH/blob/main/README.md"]
screenshots: []
assets: [{"path": "./assets/icon.png", "source": "https://github.com/starbudweiser/mSYNCH/releases/download/v1.0.2/mSYNCH.zip", "credit": "mSYNCH authors", "license": "MIT (mSYNCH repository)"}]
icon: ./assets/icon.png
---

mSYNCH keeps chosen folders identical on a Mac and an Android tablet. The Mac shows a QR code, you scan it with the Android app to pair the two, and changes then travel directly between them. No cloud server sits in the middle.

The devices find each other on the local network through Bonjour. You can also enter an IP address, including a Tailscale one, when discovery is not enough. Each folder has its own direction:

- two-way synchronization;
- send only;
- receive only.

Files move in blocks, and each block is checked with SHA-256. Previous versions go to a `.msynch-versions` folder, and conflicting edits are detected so that one side does not silently overwrite the other. Subfolders are included at any depth.

You need both halves. The GitHub release carries the Mac app and an APK that you install on the Android device yourself. The project is built and documented around the Huion X50 tablet, so treat other Android hardware as untried.

The Mac app has a menu bar icon, light and dark themes, and French, English, Spanish and Italian text. It runs on macOS 14 or later on Apple silicon, and the Mac build is notarized.
