---
name: "WindowCycle"
summary: "Switches between the windows of the frontmost app with Cmd+` forward and Cmd+Shift+` backward."
category: "Utilities"
tags:
  - window-management
  - keyboard-shortcuts
  - menu-bar
  - native
repository: "https://github.com/WhiteMinds/window-cycle"
website: "https://github.com/WhiteMinds/window-cycle"
license: "MIT"
licenseUrl: "https://github.com/WhiteMinds/window-cycle/blob/main/LICENSE"
download: "https://github.com/WhiteMinds/window-cycle/releases/latest"
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/WhiteMinds/window-cycle"
  - "https://github.com/WhiteMinds/window-cycle/blob/main/LICENSE"
  - "https://github.com/WhiteMinds/window-cycle/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/WhiteMinds/window-cycle/main/Resources/AppIcon.icns"
    credit: "WindowCycle contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Press `Cmd+\`` to cycle forward through the frontmost app's open windows, or `Cmd+Shift+\`` to step backward. Releasing Command activates the selected window when the event tap is available, and Escape hides the panel. You can also move through the list with arrow keys, `J` and `K`, or the mouse after the cursor moves. Optional window previews live in Settings and stay off by default.

The project describes itself as a prototype rather than a finished product, and keyboard conflict handling is not yet polished. It refreshes the window list on open with no AXObserver cache and sorts by Accessibility order rather than visual z-order. Cross-Space and full-screen behavior does not use private APIs.

The GitHub release DMG is self-signed and not notarized, so macOS may block the first launch. If it does, click Done, then choose Open Anyway under System Settings, Privacy & Security, or remove the quarantine attribute. Building from source requires Xcode 26.5 or later.

WindowCycle reads app names, titles, frames, and minimized states through Accessibility permission. Input Monitoring may be needed if the switcher does not consume the arrow or Escape keys, and Screen Recording is requested only when you turn on previews. The developer states the event tap runs only for switcher keys during an active session and never records or stores your typing.
