---
name: "NewFile"
summary: "Adds a New File button and right-click item to Finder, creating text, Markdown, JSON or your own file types from templates."
category: "Utilities"
tags:
  - finder
  - files
  - context-menu
  - templates
repository: "https://github.com/mariusgm/newfile"
website: "https://newfile.dev"
license: "MIT"
licenseUrl: "https://github.com/mariusgm/newfile/blob/main/LICENSE"
download: "https://github.com/mariusgm/newfile/releases/latest"
macos: "13"
arch: both
notarized: true
homebrew: "mariusgm/newfile/newfile"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/mariusgm/newfile"
  - "https://github.com/mariusgm/newfile/blob/main/LICENSE"
  - "https://github.com/mariusgm/newfile/releases/tag/v0.2.5"
  - "https://newfile.dev"
  - "https://github.com/mariusgm/homebrew-newfile/blob/main/Casks/newfile.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/mariusgm/newfile/releases/download/v0.2.5/NewFile.dmg
    credit: NewFile contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

NewFile puts a New File command where Finder only offers New Folder. Right-click the background of any Finder window, or click its toolbar button, and an empty file appears in that folder, already selected so you can type a name. If the name is taken, the next one gets a number.

Plain text is on by default. Settings adds presets for Markdown, JSON, shell scripts, `.env`, YAML, `.gitignore`, HTML and RTF, and you can define any extension of your own. Each type can carry a starter template, such as front matter, a shebang line or a JSON skeleton, which fills the new file. Drag the types into the order you want: the first enabled one is what a single click on the toolbar button creates. A submenu option folds them all under one right-click entry.

The work happens in a Finder Sync extension, Apple's supported way to add menus and toolbar items to Finder, so nothing is injected into Finder itself. You launch the app once and then turn the extension on in Login Items & Extensions. On recent macOS versions Finder hides third-party right-click items inside iCloud Drive folders, so there the toolbar button is the way in.

NewFile needs macOS 13 or later and runs on Apple silicon and Intel Macs. Version 0.2.5 is signed and notarized and updates itself through Sparkle. A Homebrew tap from the developer installs it too.
