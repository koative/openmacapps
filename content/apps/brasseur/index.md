---
name: "Brasseur"
summary: "Keeps Homebrew packages and apps up to date from the menu bar, and waits while a program is in use."
category: "Utilities"
tags:
  - package-manager
  - homebrew
  - updates
  - app-management
  - menu-bar
repository: https://github.com/dorianbayart/brasseur
website: https://brasseur.0xdba.dev/
license: "AGPL-3.0"
licenseUrl: https://github.com/dorianbayart/brasseur/blob/main/LICENSE
download: https://github.com/dorianbayart/brasseur/releases/latest
macos: "15"
arch: apple-silicon
notarized: false
freeDownload: true
homebrew: dorianbayart/tap/brasseur
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - https://github.com/dorianbayart/brasseur
  - https://github.com/dorianbayart/brasseur/blob/main/LICENSE
  - https://github.com/dorianbayart/brasseur/releases/tag/v1.6.1
  - https://brasseur.0xdba.dev/
screenshots: []
assets:
  - path: ./assets/icon.png
    source: https://github.com/dorianbayart/brasseur/releases/download/v1.6.1/Brasseur-1.6.1.zip
    credit: Brasseur contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Brasseur updates what you installed with Homebrew without being asked. It looks for new versions every four hours by default, upgrades whatever is not running, and leaves programs in use until you quit them.

- Upgrade All closes open apps the polite way, updates them and opens them again.
- Background services started through Homebrew can be started, stopped and seen with their ports.
- Apps that you installed by hand can be adopted, if Homebrew knows them, and are then updated with the rest.
- A waiting period of 24 hours or three days can hold back new app versions, in case one turns out to be compromised.
- The list of your apps can be exported and used to set up another Mac.

There is also a normal window for searching, installing and removing packages, with the live output of each command.

It works through the brew command, so Homebrew has to be installed first. Some updates need an administrator password. Brasseur asks only when you click, keeps the password in memory for 15 minutes, and can store it encrypted for use with Touch ID.

Automatic upgrades include apps that normally update themselves. If you want a certain version to stay, pin or ignore that package before you leave the app running.

Version 1.6.1 needs Apple silicon and macOS 15 or later. It carries a self-signed certificate and is not notarized, so macOS blocks a copy downloaded by hand until you allow it. That copy does not update itself; the Homebrew version does.
