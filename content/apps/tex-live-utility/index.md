---
name: "TeX Live Utility"
summary: "Updates, installs and removes TeX packages and manages backups as a graphical front end for TeX Live Manager."
category: "Writing"
tags:
  - latex
  - native
repository: https://github.com/amaxwell/tlutility
website: https://amaxwell.github.io/tlutility/
license: "BSD-3-Clause"
licenseUrl: https://github.com/amaxwell/tlutility/blob/master/LICENSE
download: https://github.com/amaxwell/tlutility/releases
macos: "10.9"
arch: both
homebrew: "tex-live-utility"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/amaxwell/tlutility
  - https://github.com/amaxwell/tlutility/blob/master/LICENSE
  - https://github.com/amaxwell/tlutility/releases
  - https://amaxwell.github.io/tlutility/
  - https://github.com/amaxwell/tlutility/blob/master/Credits.rtf
assets:
  - path: ./assets/icon.png
    source: https://github.com/amaxwell/tlutility/blob/master/TeXDistTool.icns
    credit: "Jérôme Laurens (icon design), distributed with TeX Live Utility by Adam Maxwell"
    license: "Distributed in the BSD-3-Clause TeX Live Utility repository; trademarks retained"
---

When you maintain a TeX installation on a Mac, you can run TeX Live Manager tasks in a window instead of typing `tlmgr` commands in Terminal. TeX Live Utility covers the most commonly used functions of TeX Live Manager, which ships with TeX Live 2008 and later.

TeX Live already ships with a cross-platform Perl/Tk graphical tool. That built-in tool looks less native on macOS, but it exposes more features than TeX Live Utility does. If you need less common `tlmgr` options, you will still fall back to the Perl/Tk interface or the command line.

It is a graphical front end, not a standalone TeX distribution. To compile it yourself, clone the repository, fetch its Git submodules, and build the project in Xcode on macOS 10.8 or later.

Prebuilt releases are under the BSD-3-Clause license; the record lists macOS 10.9 or later. Updates continue on GitHub. The project publishes each release as a zipped app archive.
