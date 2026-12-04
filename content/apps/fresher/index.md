---
name: "Fresher"
summary: "Finds caches, old builds, leftovers and unused toolchains on a Mac, explains each one and moves what you pick to the Trash."
category: "Utilities"
tags:
  - disk-cleaner
  - cleanup
  - disk-usage
  - storage
  - developer-utilities
alternativeTo:
  - cleanmymac
repository: "https://github.com/AlexSergey/fresher"
website: "https://getfresher.app"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/AlexSergey/fresher/blob/main/LICENSE-MIT"
download: "https://github.com/AlexSergey/fresher/releases/latest"
macos: "13"
arch: both
notarized: true
homebrew: "alexsergey/tap/fresher"
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/AlexSergey/fresher"
  - "https://github.com/AlexSergey/fresher/blob/main/LICENSE-MIT"
  - "https://github.com/AlexSergey/fresher/releases/tag/v0.2.0"
  - "https://github.com/AlexSergey/fresher/blob/main/LICENSE-APACHE"
  - "https://getfresher.app"
  - "https://github.com/AlexSergey/homebrew-tap/blob/main/Casks/fresher.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/AlexSergey/fresher/blob/main/app/tauri/icons/icon.png
    credit: "Fresher contributors"
    license: "MIT OR Apache-2.0; upstream app icon, trademarks retained"
icon: ./assets/icon.png
---

Fresher shows where a Mac's disk space went and removes only what you confirm. A scan only reads. It sorts what it finds into 49 kinds of files, and each kind has a page saying what it is, what happens if it goes, and a danger level from Safe to High.

It is written with developers' Macs in mind. It knows Xcode build data, previews and device support files, old JetBrains IDE versions, and the caches of npm, Yarn, Homebrew, Cargo, Gradle, CocoaPods, pip and Go. It also finds the dependencies and builds of projects untouched for a year, Rust and Node versions no project uses, and local AI models from Hugging Face, LM Studio and Ollama. For Docker it shows what each part takes and the command that frees it, without running it.

Removed items go to the Trash, and the Cleanups screen can put them back. Each item is checked again just before it goes, and anything that changed is skipped. Fresher can also uninstall an app together with its caches and settings.

Compared with CleanMyMac, Fresher has no background helper and no scheduled scans, and it never asks for administrator rights. The developer says it makes no network requests at all. It is a young project, first published in November 2026. Version 0.2.0 is a universal build for macOS 13 or later and is notarized.
