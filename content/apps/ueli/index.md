---
name: "Ueli"
summary: "A keystroke launcher for opening apps, files, bookmarks and quick conversions from a single search box."
category: "Productivity"
tags:
  - launcher
  - search
  - keyboard-shortcuts
  - cross-platform
alternativeTo:
  - alfred
  - spotlight
repository: https://github.com/oliverschwendener/ueli
website: https://ueli.app
license: "MIT"
licenseUrl: https://github.com/oliverschwendener/ueli/blob/main/LICENSE
download: https://github.com/oliverschwendener/ueli/releases
arch: both
maintenance: "unmaintained"
maintenanceNote: "The developer stopped work in December 2026 and archived the repository; version 9.29.2 is the last release."
notarized: false
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/oliverschwendener/ueli
  - https://github.com/oliverschwendener/ueli/blob/main/LICENSE
  - https://github.com/oliverschwendener/ueli/releases
  - https://ueli.app
  - https://formulae.brew.sh/cask/ueli
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/oliverschwendener/ueli/main/assets/Build/app-icon-dark.png
    credit: "Oliver Schwendener and Ueli contributors"
    license: "MIT repository asset; trademarks retained"
---

Press Alt+Space to pull up a search window, then type to launch apps, open files, or jump to browser bookmarks. Arrow keys move through results, Enter launches the selection, and Cmd+K opens a menu of extra actions. You can pin frequent items as favorites so they always stay at the top of the list.

Press Cmd+, to open Settings and toggle individual extensions as needed. Built-in extensions cover a calculator, currency and color converters, Base64 conversion, a password generator, and a UUID/GUID generator. Other options include appearance switching, DeepL translation, custom web searches, terminal launching, system commands, Visual Studio Code integration, and JetBrains Toolbox projects. Unlike Alfred, Ueli is open source under the MIT license and also runs on Windows and Linux.

The macOS builds are neither signed nor notarized, so Gatekeeper blocks the first launch. To open it, go to System Settings, choose Privacy & Security, and click Open Anyway. Download it only from ueli.app or the GitHub repository.

Development has ended. The repository was archived on December 3, 2026, and version 9.29.2 is the last release, with disk images for both Intel and Apple silicon Macs. You can keep running it, but it will receive no bug fixes or security updates.
