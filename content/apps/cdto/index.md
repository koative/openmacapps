---
name: "cd to\u2026"
summary: "A Finder toolbar button that opens a Terminal window at the folder you are currently viewing."
category: "Utilities"
tags:
  - finder
  - terminal
  - shell
repository: "https://github.com/jbtule/cdto"
website: "https://github.com/jbtule/cdto"
license: "MIT"
licenseUrl: "https://github.com/jbtule/cdto/blob/master/LICENSE"
download: "https://github.com/jbtule/cdto/releases/latest"
arch: both
freeDownload: true
homebrew: "cd-to"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - "https://github.com/jbtule/cdto"
  - "https://github.com/jbtule/cdto/blob/master/LICENSE"
  - "https://github.com/jbtule/cdto/releases/latest"
assets:
  - path: ./assets/icon.png
    source: "https://raw.githubusercontent.com/jbtule/cdto/master/cd%20to%20.../cd%20to%20.../Assets.xcassets/AppIcon.appiconset/monterey512.png"
    credit: "Jay Tuley"
    license: "MIT repository asset; app name and icon retained by Jay Tuley"
---

Command-drag the app into the Finder toolbar from Applications, and one click opens a new Terminal window at the current folder. If you select a package, it opens the parent directory; if you browse inside a package, it opens the package itself. It uses Apple events and is shell agnostic, working with bash, fish, or zsh.

The main limit is terminal support. Version 3.0 dropped plugins, so the app works only with Terminal.app and no longer supports third-party terminals. The latest packaged release, 3.1.3, is from April 2022, though the repository still receives pushes.

Two `defaults write` preferences customize behavior under `name.tuley.jay.cd-to`. Set `cdto-close-default-window` to `true` to close Terminal's extra default window when clicking the button. Set `cdto-new-window-setting` to a theme name like `Red Sands` to apply that Terminal profile.

The app ships as a universal binary for Apple silicon and Intel Macs, hides its Dock icon, and has been hardened and notarized since version 3.0.
