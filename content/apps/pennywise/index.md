---
name: "Pennywise"
summary: "Opens any website or video in a small floating window that stays above other apps, with adjustable opacity."
category: "Utilities"
tags:
  - floating-window
  - video
  - cross-platform
repository: "https://github.com/nilbuild/pennywise"
website: "https://github.com/nilbuild/pennywise"
license: "MIT"
licenseUrl: "https://github.com/nilbuild/pennywise/blob/master/license.md"
download: "https://github.com/nilbuild/pennywise/releases"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
maintenance: unmaintained
maintenanceNote: "The README says Pennywise is not maintained (checked 2026-11-06)."
sources:
  - "https://github.com/nilbuild/pennywise"
  - "https://github.com/nilbuild/pennywise/blob/master/license.md"
  - "https://github.com/nilbuild/pennywise/releases"
---

Press Cmd+Shift+D while watching a tutorial or following docs to let clicks pass through a floating browser window to the app underneath. You can keep any website or media file pinned in a small window above your workspace without switching back and forth.

- Keep the window above every other app, resized and placed anywhere on your screen.
- Adjust opacity with Cmd+0 through Cmd+9, or fine-tune it using Cmd+Shift+Up and Cmd+Shift+Down.
- Play videos from YouTube, Vimeo, Twitch, and Dailymotion in a distraction-free embedded player by default.
- Toggle the address bar with Cmd+Shift+L, focus the URL field with Cmd+L, and reload pages with Cmd+M.

The developer marks Pennywise as unmaintained and points users to Always on Top, and its latest release is from June 2019 with a December 2025 repository push. Automatic video embedding can fail on restricted YouTube videos. Turning off Embed Videos in the Edit menu loads the full page instead.

Opacity shortcuts work only on macOS and Windows, and you can install the macOS build with Homebrew using `brew install --cask pennywise`. Legacy Flash playback requires Chrome's PepperFlash plugin. Copy or link the plugin into `~/.pennywise-flash`. While detached mode is active, regain control by clicking the Dock icon or switching back to the window.
