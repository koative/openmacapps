---
name: "DAWN"
summary: "Switches between workspaces by opening the apps that belong to one and hiding or closing the rest."
category: "Productivity"
tags:
  - workspaces
  - window-management
  - menu-bar
  - automation
repository: "https://github.com/open-dawn/dawn"
website: "https://opendawn.app"
license: "GPL-3.0"
licenseUrl: "https://github.com/open-dawn/dawn/blob/main/LICENSE.txt"
download: "https://github.com/open-dawn/dawn/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "open-dawn/dawn/dawn"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/open-dawn/dawn"
  - "https://github.com/open-dawn/dawn/blob/main/LICENSE.txt"
  - "https://github.com/open-dawn/dawn/releases/tag/v1.2.0"
  - "https://github.com/open-dawn/dawn/releases/tag/v1.1.0"
  - "https://github.com/open-dawn/dawn/blob/main/dawnAgent/Docs/Actions.md"
  - "https://github.com/open-dawn/homebrew-dawn"
  - "https://opendawn.app"
assets:
  - path: ./assets/icon.png
    source: https://github.com/open-dawn/dawn/releases/download/v1.2.0/DAWN-1.2.0.dmg
    credit: OpenDawn
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

DAWN groups the apps you use for one kind of work into a workspace and switches between them on request. Entering a workspace opens or shows its apps, can apply a saved window layout to each, and hides or closes what does not belong; a workspace can also run a shell command as it starts.

You build a workspace in a short sequence of steps: a name and icon, the apps it contains, how they should open, and a final review. Apps you mark as protected are left alone whenever you switch. A menu bar agent does the switching in the background, and its icon changes while a workspace is active.

The optional `dawncli` command, installed from Settings, lists, creates, edits, switches, archives and deletes workspaces, and reads or changes DAWN's settings. Version 1.2.0 renamed contexts to workspaces, so older scripts that called `dawncli context` need `dawncli workspace` instead.

DAWN needs an Apple silicon Mac with macOS 15 or later, and the Accessibility permission to manage apps and windows. macOS may also ask you to allow its background item. The disk image is signed and notarized, and a cask in the project's own Homebrew tap installs the same build. The app checks for updates on its own but waits for you to install them. Sharing update-check analytics is opt-in and can be changed in Settings.
