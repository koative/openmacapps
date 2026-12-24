---
name: "RecognizeMe"
summary: "Unlocks the Mac's lock screen when the camera recognises your face, using templates and checks that stay on the Mac."
category: "Privacy & security"
tags:
  - face-unlock
  - lock-screen
  - camera
  - security
repository: "https://github.com/RyoShiori/RecognizeMe"
website: "https://github.com/RyoShiori/RecognizeMe"
license: "GPL-3.0"
licenseUrl: "https://github.com/RyoShiori/RecognizeMe/blob/main/LICENSE"
download: "https://github.com/RyoShiori/RecognizeMe/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/RyoShiori/RecognizeMe"
  - "https://github.com/RyoShiori/RecognizeMe/blob/main/LICENSE"
  - "https://github.com/RyoShiori/RecognizeMe/releases/tag/v1.2.2"
assets:
  - path: ./assets/icon.png
    source: https://github.com/RyoShiori/RecognizeMe/blob/main/docs/app-icon-light.png
    credit: RecognizeMe contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

RecognizeMe unlocks your Mac when the front camera recognises your face on the lock screen. You enrol a primary face, and optionally an alternate one with glasses or in other light, by turning your head through an on-screen ring. When the Mac locks, a small panel drops from the notch, the camera starts, and a match types your login password into the password field and presses Return.

To do that it keeps your login password in the Keychain. Face templates are saved encrypted with AES-256-GCM, and raw face crops never touch the disk. Recognition, the anti-spoofing model and the Keychain work all run on the Mac, and the only network request is the update check.

Settings live in a pane in System Settings.

- A delay after a manual lock keeps it from unlocking straight away while you are still sitting there.
- After a chosen number of failed matches, from 1 to 10, it gives way to the normal password prompt.
- An optional window, from 15 minutes to 4 hours, asks for Touch ID or your password again before face unlock resumes.
- The camera switches off on an unattended lock screen after one to five minutes.

Ordinary Mac cameras have no depth or infrared sensor, so a high-quality replay on a screen or a 3D mask could still fool it despite the liveness checks. Treat it as a convenience, not a replacement for Touch ID, FileVault or your password.

It needs an Apple silicon Mac with a camera and macOS 15 or later. The installer is a notarized package from a Developer ID that adds the app and a System Settings pane, and later versions update through Sparkle.
