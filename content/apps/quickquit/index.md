---
name: "QuickQuit"
summary: "Asks every app in the Dock to quit when you press Control-Shift-Q, and leaves alone the ones you choose to keep."
category: "Utilities"
tags:
  - keyboard-shortcuts
  - app-management
  - processes
repository: "https://github.com/choudharyjayesh668/QuickQuit"
website: "https://quickquit.site"
license: "MIT"
licenseUrl: "https://github.com/choudharyjayesh668/QuickQuit/blob/main/LICENSE"
download: "https://github.com/choudharyjayesh668/QuickQuit/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/choudharyjayesh668/QuickQuit"
  - "https://github.com/choudharyjayesh668/QuickQuit/blob/main/LICENSE"
  - "https://github.com/choudharyjayesh668/QuickQuit/releases/tag/v1.5.1"
  - "https://quickquit.site"
assets:
  - path: ./assets/icon.png
    source: https://github.com/choudharyjayesh668/QuickQuit/releases/download/v1.5.1/QuickQuit.dmg
    credit: QuickQuit contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Press Control-Shift-Q and QuickQuit asks every open app in the Dock to quit, as if you had chosen Quit in each one. Apps with unsaved work show their usual save prompt. Nothing is forced, so an app that waits for your answer stays open until you give it.

Finder is never asked to quit. Three settings change what happens to the rest:

- The Keep Open list names apps the shortcut always skips.
- Menu bar apps stay open unless you include them.
- Finder windows can be closed too, which needs macOS's permission to control Finder.

If Quick Look previews are open, QuickQuit can dismiss them once you grant Accessibility access. The rest works without that permission. When another app already owns the shortcut, you see one alert, and QuickQuit tries again every 30 seconds.

There are two ways to get it. The release page has a disk image with a ready-made app for Apple silicon and Intel. The project's own instructions build it on your Mac from source, through a script, npm or Bun, and need Apple's Command Line Tools with Swift 6. That route also adds a launch agent that starts QuickQuit at login and reopens it when it exits, so quitting it for good means uninstalling it.

The app contains no analytics and goes online only when you click Check for Updates. Installing an update from there downloads the newest source code and builds it. QuickQuit needs macOS 13 or later. The disk image is ad-hoc signed and not notarized, and macOS will block the first launch.
