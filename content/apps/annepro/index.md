---
name: "AnnePro"
summary: "Changes the lighting and key layout of an AnnePro keyboard over Bluetooth from the menu bar."
category: "Utilities"
tags:
  - keyboard
  - bluetooth
  - keyboard-customization
  - hardware
repository: "https://github.com/msvisser/AnnePro-mac"
website: "https://github.com/msvisser/AnnePro-mac"
license: "MIT"
licenseUrl: "https://github.com/msvisser/AnnePro-mac/blob/master/LICENSE"
download: "https://github.com/msvisser/AnnePro-mac/releases/latest"
macos: "10.12"
arch: both
notarized: false
freeDownload: true
maintenance: unmaintained
maintenanceNote: "No commit since November 2018 (checked 2026-11-06)."
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/msvisser/AnnePro-mac"
  - "https://github.com/msvisser/AnnePro-mac/blob/master/LICENSE"
  - "https://github.com/msvisser/AnnePro-mac/releases/download/v0.3/AnnePro.app.zip"
---

Change the lighting and key layout of an AnnePro keyboard from a Mac over Bluetooth. AnnePro lives in the menu bar. It opens windows for editing both settings.

Right-click the app and choose Open the first time you launch it to clear the macOS warning message, and add it under Login Items to run it automatically at startup.

- Edits keyboard lighting and key layouts over a Bluetooth connection.
- Imports and exports lighting settings from the app.
- Retries key layout uploads automatically when a transfer stops halfway.
- Launches at login once added under Users & Groups in System Preferences.

The developer describes the app as unfinished, with unimplemented features and Bluetooth transfer bugs. Lighting uploads do not retry after stopping halfway, so you may need to send them again. It requires macOS 10.12 or later and is an Intel build that uses Rosetta 2 on Apple silicon. It is under the MIT license, and the last push and release date from November 2018. macOS blocks the first launch because the app is not notarized; you can allow it in System Settings. It is an Intel build, which Apple silicon Macs run through Rosetta 2.
