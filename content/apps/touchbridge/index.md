---
name: "TouchBridge"
summary: "Lets your iPhone approve sudo prompts on your Mac, after a PAM module verifies the phone's signature."
category: "Privacy & security"
tags:
  - security
  - privacy
  - authentication
repository: "https://github.com/HMAKT99/UnTouchID"
website: "https://hmakt99.github.io/UnTouchID/"
license: "MIT"
licenseUrl: "https://github.com/HMAKT99/UnTouchID/blob/main/LICENSE"
download: "https://github.com/HMAKT99/UnTouchID/releases/latest"
macos: "13"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/HMAKT99/UnTouchID"
  - "https://github.com/HMAKT99/UnTouchID/blob/main/LICENSE"
  - "https://github.com/HMAKT99/UnTouchID/releases"
  - "https://hmakt99.github.io/UnTouchID/"
  - "https://github.com/HMAKT99/UnTouchID/blob/main/docs/setup.md"
  - "https://github.com/HMAKT99/UnTouchID/blob/main/docs/limitations.md"
  - "https://github.com/HMAKT99/UnTouchID/blob/main/SECURITY.md"
  - "https://github.com/HMAKT99/UnTouchID/blob/main/homebrew/touchbridge.rb"
  - "https://github.com/HMAKT99/UnTouchID/blob/main/installer/build-release.sh"
assets:
  - path: ./assets/icon.png
    source: https://github.com/HMAKT99/UnTouchID/blob/main/assets/icon.png
    credit: TouchBridge contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Run a sudo command on the Mac and TouchBridge sends the request to your iPhone, where Face ID or Touch ID approves it. A PAM module on the Mac checks the phone's signature over each request. Unknown, failed or timed-out answers fall back to your password.

Setup takes some work. You install the Mac tools, build the iPhone app in Xcode with your own signing team, pair by scanning a QR code, compare key fingerprints and enroll the phone as an administrator. Homebrew installs from the project's own tap and does not include the iPhone app. After each Homebrew upgrade, you have to reactivate the sudo hook.

Know the limits before installing. Unlocking at the lock screen does not work on macOS 27. FileVault preboot, Apple Pay and hardware-bound Keychain items are out of scope. Each phone pairs with one Mac at a time, and Android, Watch and browser modes cannot approve sudo.

Version 2 fixed a flaw in 1.x that let processes running as your user get sudo without the phone. Upgrading means rebuilding the iPhone app and pairing again. Keep a separate password or administrator recovery route, because a broken PAM setup can lock you out of sudo.

The Mac needs macOS 13 or later. The download is not notarized, so Gatekeeper may block the first launch until you allow it.
