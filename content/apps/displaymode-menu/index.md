---
name: "DisplayMode Menu"
summary: "Menu bar utility for switching display resolutions and refresh rates, with Apple Shortcuts actions."
category: "Utilities"
tags:
  - display
  - menu-bar
  - shortcuts
repository: "https://github.com/peaz/displaymodemenu"
website: "https://github.com/peaz/displaymodemenu"
license: "Apache-2.0"
licenseUrl: "https://github.com/peaz/displaymodemenu/blob/main/LICENSE.txt"
download: "https://github.com/peaz/displaymodemenu/releases/latest"
macos: "13"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/peaz/displaymodemenu"
  - "https://github.com/peaz/displaymodemenu/blob/main/LICENSE.txt"
  - "https://github.com/peaz/displaymodemenu/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/peaz/displaymodemenu/main/DisplayModeMenu/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png"
    credit: "Ken Ng"
    license: "Apache-2.0; upstream app icon, trademarks retained"
---

Click the menu bar icon to change a connected display's resolution and refresh rate without opening System Settings. DisplayMode Menu organizes modes per display, highlights the active mode in bold blue, and reloads the list whenever you open the menu.

When you connect or swap monitors, the Refresh Displays command forces a reload. You can save preferred modes as favorites in Settings and trigger mode switches automatically through Apple Shortcuts.

- Save favorite display modes in Settings for quick per-display access, and copy any line directly into a shortcut.
- Browse all modes in a submenu per display, filtered to 60 Hz or higher by default, with low-resolution modes configurable in Settings.
- Click a display name in the menu to copy it for Shortcuts; macOS asks for notification permission to confirm the copy, which you can deny.
- Use the Set Display Mode Shortcuts action with either `width,height,refreshRate,hiDPI` or `WIDTHxHEIGHT[@REFRESH]`, leaving Display Name blank for the main screen.

DisplayMode Menu requires macOS 13 or later. You can install it with Homebrew or download the signed, notarized release zip. If macOS still warns, run the `xattr -cr` command from the README to clear quarantine. Building from source requires Xcode 14 or later, Swift 5.7 or later, and the macOS Command Line Tools.
