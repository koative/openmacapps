---
name: "Quitty"
summary: "Quits each app automatically once its last window closes, with include and exclude lists and an optional delay."
category: "Utilities"
tags:
  - window-management
  - automation
  - menu-bar
repository: "https://github.com/chentao1006/Quitty"
website: "https://quitty.ct106.com/"
license: "MIT"
licenseUrl: "https://github.com/chentao1006/Quitty/blob/main/LICENSE"
download: "https://github.com/chentao1006/Quitty/releases/latest"
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/chentao1006/Quitty"
  - "https://github.com/chentao1006/Quitty/blob/main/LICENSE"
  - "https://github.com/chentao1006/Quitty/releases/latest"
  - "https://quitty.ct106.com/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/chentao1006/Quitty/main/Quitty/Assets.xcassets/AppIcon.appiconset/App%20Store-512%402x.png"
    credit: "chentao1006"
    license: "MIT (repository); upstream app icon, trademarks retained"
---

Close the last window of a Mac app, and Quitty terminates that app for you after an optional delay of zero to five seconds. You can restrict Quitty to an include list or use exclude mode to quit everything except apps you keep. Quitty can launch at login. It syncs settings and app rules across Macs through iCloud Drive or Dropbox.

Because macOS apps handle windows in different ways, Quitty cannot guarantee accurate quitting for every app. The README recommends excluding IDEs such as Xcode and VS Code so builds or background tasks are not closed by mistake. Quitty ignores critical system processes like Finder, Dock, and Spotlight, and it aborts whenever the Accessibility API fails to return a valid window count.

Quitty requires Accessibility permission to watch window-close events via raw Accessibility observers. Quitty targets macOS Tahoe. You can also install Quitty through Homebrew or build it from source with the included script. If the engine does not start, you can run a built-in diagnostic, and you can report misbehaving apps to help tune detection.

Anonymous usage analytics run by default, sending events such as launches and auto-quits over HTTPS to the developer's AppStats server, or Aptabase on older builds. The developer says no personally identifiable information is collected, and you can turn sharing off under Settings > General.
