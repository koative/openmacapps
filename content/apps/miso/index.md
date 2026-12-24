---
name: "mISO"
summary: "Creates, mounts, converts and extracts disk images, from ISO and DMG to older CD formats."
category: "Utilities"
tags: ["disk-image", "iso", "dmg", "file-conversion", "finder-extension"]
repository: "https://github.com/starbudweiser/mISO"
website: "https://github.com/starbudweiser/mISO"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mISO/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mISO/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources: ["https://github.com/starbudweiser/mISO", "https://github.com/starbudweiser/mISO/blob/main/LICENSE", "https://github.com/starbudweiser/mISO/releases/tag/v1.1.0", "https://github.com/starbudweiser/mISO/blob/main/README.md"]
screenshots: []
assets: [{"path": "./assets/icon.png", "source": "https://github.com/starbudweiser/mISO/releases/download/v1.1.0/mISO.zip", "credit": "mISO authors", "license": "MIT (mISO repository)"}]
icon: ./assets/icon.png
---

mISO works with disk images: you can create one, mount it, convert it to another format, extract its contents or inspect it. A right-click menu in the Finder covers the common actions, and a menu bar icon counts mounted volumes and ejects them.

Format support comes from three places:

- macOS tools handle ISO, DMG, IMG, CDR, TOAST and sparse images, including encrypted DMGs.
- Decoders written for the app read CUE/BIN, MDF/MDS, NRG, CCD, ISZ and ECM files.
- Optional tools such as `qemu-img`, `7zz` or `chdman` add virtual machine disks and CHD files when you have installed them.

That last group is the main limit to keep in mind. VHD, VMDK, QCOW2 and CHD support depends on those separate tools being present on your Mac; mISO detects them automatically.

For CUE/BIN images, the audio tracks can be extracted as WAV files. The same Finder actions are also registered as system Services. Text size and interface size can be increased, and a highly legible font is available as an option.

mISO requires macOS 15 or later on Apple silicon. The release is Developer ID signed and notarized.
