---
name: 'Pastel'
summary: "Finds and downloads earlier versions of iPhone, iPad, and Vision Pro apps from Apple using your own account."
category: 'Utilities'
tags:
  - ios
  - iphone
  - ipad
  - downloads
repository: https://github.com/EEliberto/Pastel-macOS
website: https://github.com/EEliberto/Pastel-macOS
license: 'Apache-2.0'
licenseUrl: https://github.com/EEliberto/Pastel-macOS/blob/main/LICENSE
download: https://github.com/EEliberto/Pastel-macOS/releases
macos: "26"
arch: apple-silicon
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/EEliberto/Pastel-macOS
  - https://github.com/EEliberto/Pastel-macOS/blob/main/LICENSE
  - https://github.com/EEliberto/Pastel-macOS/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/EEliberto/Pastel-macOS/main/Pastel/PastelAboutIcon.png
    credit: 'EEliberto'
    license: 'Apache-2.0 repository asset; project name and icon retained by the author'
---

Before replacing an iPhone, iPad, or Vision Pro app, you can download an earlier IPA build with Pastel. It searches the App Store and gathers version history from Timbrd, Agzy, Bilin, and Apple, while always fetching IPAs from Apple. You can also enter an App ID and version ID directly.

Free apps are added to your account after confirmation, while paid apps must already be purchased. You can control concurrent downloads, pause or resume items, and browse finished IPAs grouped by app with version, region, account, and update status. From the library, you can reveal files in Finder or share them via AirDrop.

Pastel requires macOS 26 or later on Apple silicon. Its interface supports Simplified Chinese, Traditional Chinese, Japanese, Korean, and Thai. Building from source requires `npm install` in `NodeProject` and Xcode, with no Apple developer account needed.

You must sign in with an Apple account and complete two-factor authentication in Settings. Passwords and session data are encrypted with AES-GCM under a master key in macOS Keychain, and saved sessions are reused with Apple App Store services. Network traffic follows macOS proxy settings and supports HTTP, HTTPS, SOCKS5, `ALL_PROXY`, and `NO_PROXY`.
