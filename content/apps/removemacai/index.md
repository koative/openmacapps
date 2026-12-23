---
name: "RemoveMacAI"
summary: "Turns off Apple Intelligence and deletes its models, with optional privacy and system tweaks that can each be undone."
category: "Privacy & security"
tags:
  - privacy
  - cleanup
  - storage
  - customization
repository: "https://github.com/omlahore/RemoveMacAI"
website: "https://omlahore.github.io/RemoveMacAI/"
license: "MIT"
licenseUrl: "https://github.com/omlahore/RemoveMacAI/blob/main/LICENSE"
download: "https://github.com/omlahore/RemoveMacAI/releases/latest"
homebrew: "removemacai"
macos: "15.1"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/omlahore/RemoveMacAI"
  - "https://github.com/omlahore/RemoveMacAI/blob/main/LICENSE"
  - "https://github.com/omlahore/RemoveMacAI/releases/tag/v1.3.1"
  - "https://omlahore.github.io/RemoveMacAI/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/omlahore/RemoveMacAI/releases/download/v1.3.1/RemoveMacAI.zip
    credit: RemoveMacAI contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

RemoveMacAI switches off Apple Intelligence on a Mac and deletes the downloaded models, then blocks them from downloading again. You pick which features to keep, such as Writing Tools or Genmoji, and review the full list of changes before anything is applied. Every change goes into an undo history, and Undo Everything puts the Mac back.

The app opens on Apple Intelligence alone. Show More Tools adds further sections:

- Privacy: Mac Analytics, personalised ads, Siri and Dictation improvement, Spotlight internet results and Safari search suggestions.
- Annoyances and Finder defaults, such as the click-wallpaper gesture, file extensions and `.DS_Store` files on network drives.
- Background items that other apps install, like updaters, shown with what they run.
- Storage: old macOS installers, iPhone update files, Xcode build data, simulators and Apple's optional apps.

Two presets, Recommended and Maximum privacy, select a sensible set, and nothing changes until you confirm. A `removemacai` command does the same work from Terminal and shares the undo history with the app. A paid Pro key adds reapplying settings after macOS updates and a weekly cleanup, and its code sits in the same MIT repository.

Version 1.3.1 runs on Apple silicon only and needs macOS 15.1 or later; the README marks macOS 26 and 27 as the tested releases. It is ad-hoc signed and not notarized, so the first launch needs Open Anyway in Privacy and Security settings. The interface comes in English and twelve other languages, including German, Japanese and Simplified Chinese.
