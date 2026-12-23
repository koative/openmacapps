---
name: "mMTP"
summary: "Mounts Android phones and tablets as Finder volumes over USB, without a kernel extension or macFUSE."
category: "Utilities"
tags: ["android", "mtp", "file-transfer", "usb", "finder"]
alternativeTo: ["android-file-transfer"]
repository: "https://github.com/starbudweiser/mMTP"
website: "https://github.com/starbudweiser/mMTP"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mMTP/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mMTP/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources: ["https://github.com/starbudweiser/mMTP", "https://github.com/starbudweiser/mMTP/blob/main/LICENSE", "https://github.com/starbudweiser/mMTP/releases/tag/v1.0.2", "https://github.com/starbudweiser/mMTP/blob/main/README.md"]
screenshots: []
assets: [{"path": "./assets/icon.png", "source": "https://github.com/starbudweiser/mMTP/releases/download/v1.0.2/mMTP-1.0.2-macOS.zip", "credit": "mMTP authors", "license": "MIT (mMTP repository)"}]
icon: ./assets/icon.png
---

mMTP makes an Android phone or tablet show up in the Finder. Plug it in with a USB cable, unlock it and choose file transfer in the Android USB notification. Internal storage and the SD card then appear as volumes that you browse and copy to like any drive.

Nothing is installed on the Android side, and USB debugging stays off. The app talks to the device with the standard MTP protocol. It exposes each storage through a WebDAV bridge that only listens on your own Mac. macOS mounts that bridge itself, which is why no kernel extension or macFUSE is needed.

Compared with Android File Transfer, you work in ordinary Finder windows instead of a separate file browser.

Eject the volume from mMTP or from its menu bar icon before unplugging the cable. The app can live in the Dock, the menu bar or both.

It has dark and sand themes and follows the system language among French, English, Spanish and Italian, with English as the fallback. Updates come from GitHub releases and their Developer ID signature is checked.

mMTP runs on macOS 14 or later on Apple silicon. The download is notarized.
