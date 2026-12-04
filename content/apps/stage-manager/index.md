---
name: "Stage Manager"
summary: "Rebuilds Apple's Stage Manager with stages that survive restarts, keyboard switching and per-screen window layouts."
category: "Productivity"
tags:
  - window-management
  - window-manager
  - workspaces
  - keyboard-shortcuts
repository: https://github.com/eugene-tea/stage-manager
website: https://eugene-tea.github.io/stage-manager/
license: "MIT"
licenseUrl: https://github.com/eugene-tea/stage-manager/blob/master/LICENSE
download: https://github.com/eugene-tea/stage-manager/releases/latest
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
homebrew: "eugene-tea/tap/stage-manager"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources: ["https://github.com/eugene-tea/stage-manager", "https://github.com/eugene-tea/stage-manager/blob/master/LICENSE", "https://github.com/eugene-tea/stage-manager/blob/master/README.md", "https://github.com/eugene-tea/stage-manager/blob/master/docs/MODES.md", "https://github.com/eugene-tea/stage-manager/releases/tag/v1.10.1", "https://eugene-tea.github.io/stage-manager/", "https://github.com/eugene-tea/homebrew-tap/blob/main/Casks/stage-manager.rb"]
assets:
  - path: ./assets/icon.png
    source: https://github.com/eugene-tea/stage-manager/blob/master/packaging/AppIcon.icns
    credit: Stage Manager contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Stage Manager groups your windows into stages and keeps recent ones as cards in a strip on the left, the way the Stage Manager built into macOS does. Clicks, drags and keys behave like Apple's, and with its additions left off it acts the same.

The additions are the ones people have asked Apple for since 2022.

- Stages return after a restart, in the same order.
- Windows remember their size and position for each screen setup, such as the laptop alone or docked to an external display.
- Opening an app with Shift held puts it in the current stage, and dropping one card on another merges the two stages.
- Control-Option with a number switches stages or sends a window to one.
- Cards can follow a custom order or the Dock's, and windows can be kept clear of the strip.

Everything else lives in one plain text config file: rules that place new windows by app and title, named stages, the size and tilt of the strip, and the timing of each animation.

Because macOS offers no public way to hide a window and keep it ready, the app has three engines. The default moves windows through the Accessibility permission, a second uses Spaces, and a third keeps Apple's own strip and adds only the extras. Apple's Stage Manager has to be off for the first two, and the app offers to turn it off. Screen Recording access is optional and puts live window pictures on the cards.

Version 1.10.1 needs macOS 14 or later on Apple silicon, and it is signed and notarized.
