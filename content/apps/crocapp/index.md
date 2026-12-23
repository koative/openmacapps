---
name: "CrocApp"
summary: "Sends files, folders and text to another device with a short code phrase, using croc's end-to-end encrypted transfers."
category: "Internet"
tags:
  - file-transfer
  - file-sharing
  - encryption
  - privacy
alternativeTo:
  - airdrop
repository: "https://github.com/bakirgdev/CrocApp"
website: "https://crocapp.dev"
license: "MIT"
licenseUrl: "https://github.com/bakirgdev/CrocApp/blob/main/LICENSE"
download: "https://github.com/bakirgdev/CrocApp/releases/latest"
macos: "26"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/bakirgdev/CrocApp"
  - "https://github.com/bakirgdev/CrocApp/blob/main/LICENSE"
  - "https://github.com/bakirgdev/CrocApp/releases/latest"
  - "https://apps.apple.com/app/crocapp/id6805675003"
  - "https://github.com/schollz/croc"
---

CrocApp sends files, folders or a block of text from your Mac to another device anywhere, with no account and no shared network. You pick what to send and the app shows a short code phrase such as apple-house-car, which you say aloud, message or show as a QR code. The other side types the phrase, previews the file list and accepts. An AirDrop transfer has to start within about 10 meters; a code phrase has no such limit.

It is a graphical front end for croc, the command-line transfer tool by Zack Scholl. CrocApp embeds croc's Go library instead of calling the binary, so the other device can run either CrocApp or the plain croc command.

- Both devices derive a session key from the phrase with PAKE, so the phrase never crosses the network in clear text.
- The app tries the local network and a relay at once, and the relay only sees encrypted data.
- You can point it at your own croc relay instead of the public ones.
- Transfer history stays on the device.

The project is unofficial and not affiliated with croc's author, and neither has had an outside security audit. The same app runs on iPhone and iPad through the App Store. The GitHub download needs macOS 26 or later. It is an Apple silicon build with a Developer ID signature and Apple's notarization, and it updates itself through Sparkle.
