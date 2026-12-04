---
name: "EasyAlias"
summary: "Turns terminal commands into shell aliases and multi-step automations you run by hotkey, schedule or click."
category: "Developer tools"
tags:
  - terminal
  - shell
  - automation
  - developer-utilities
  - cross-platform
repository: "https://github.com/hannesgnann-hub/easyalias"
website: "https://easyalias.org"
license: "MIT"
licenseUrl: "https://github.com/hannesgnann-hub/easyalias/blob/main/LICENSE"
download: "https://github.com/hannesgnann-hub/easyalias/releases/latest"
macos: "11"
arch: apple-silicon
notarized: false
freeDownload: true
homebrew: "hannesgnann-hub/tap/easyalias"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/hannesgnann-hub/easyalias"
  - "https://github.com/hannesgnann-hub/easyalias/blob/main/LICENSE"
  - "https://github.com/hannesgnann-hub/easyalias/releases/tag/v1.1.1"
  - "https://easyalias.org"
  - "https://github.com/hannesgnann-hub/homebrew-tap/blob/main/Casks/easyalias.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/hannesgnann-hub/easyalias/blob/main/mac_src/src-tauri/icons/icon.icns
    credit: EasyAlias contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

EasyAlias keeps your shell aliases in a window instead of in `.zshrc`. You give a command a short name, pick what it does, such as changing to a folder, opening a file or running a build, and the exact shell line is shown before you save. Every new terminal window has the alias right away.

The app writes your aliases to `~/.easyalias/aliases.zsh` and adds one `source` line to your startup files. On first start it can import the aliases you already have, backing up every file it touches.

- Automations chain commands and waits in one shell session, with live output for each step.
- An automation can run on a schedule through launchd, even with the app closed, or from a global hotkey.
- A marketplace site offers ready-made alias and automation packages you import as JSON.
- An optional sync server, run yourself in Docker, keeps chosen aliases the same across computers.

Deleted items sit in a 30-day trash, and the whole set exports to a portable JSON backup. The Mac app works with VoiceOver and the keyboard alone. It needs no account.

The GitHub release for the Mac is a zipped app for Apple silicon only. It is ad hoc signed and not notarized, so macOS asks you to approve it in Privacy & Security on first launch. A sandboxed Mac App Store edition handles aliases only, without automations. Windows and Linux builds and a terminal UI are also available.
