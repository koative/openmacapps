---
name: "PanelBar"
summary: "Opens a control panel from the menu bar with switches, sound output, shortcuts and apps that you arrange yourself."
category: "Utilities"
tags:
  - menu-bar
  - customization
  - shortcuts
  - bluetooth
  - volume
  - brightness
repository: "https://github.com/Retromadee/PanelBar"
website: "https://github.com/Retromadee/PanelBar"
license: "MIT"
licenseUrl: "https://github.com/Retromadee/PanelBar/blob/main/LICENSE"
download: "https://github.com/Retromadee/PanelBar/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://github.com/Retromadee/PanelBar"
  - "https://github.com/Retromadee/PanelBar/blob/main/LICENSE"
  - "https://github.com/Retromadee/PanelBar/releases/tag/v1.0.1"
  - "https://github.com/Retromadee/PanelBar/blob/main/docs/DEVELOPMENT.md"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Retromadee/PanelBar/releases/download/v1.0.1/PanelBar-1.0.1.dmg
    credit: PanelBar contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Click PanelBar's grid icon in the menu bar and a panel of controls opens, laid out the way you want. Edit Controls lets you drag them around, resize them, add new ones and remove the rest.

The set covers Wi-Fi, Bluetooth, Dark Mode, Night Shift, keeping the Mac awake, sound and display brightness. Changing the sound output takes two clicks. You can also add buttons for your own apps and for anything you have built in Apple's Shortcuts app.

It brings the movable controls of newer macOS versions to older ones. The developer names Ventura, Sonoma and Sequoia as the supported systems, which are macOS 13 to 15.

A few controls depend on something else:

- A Focus button needs a shortcut with the Set Focus action, which you add yourself.
- Low Power works only with LowPowerBar, a separate app by the same developer.
- Night Shift, brightness, Dark Mode and Bluetooth use private Apple functions. If a macOS update removes one, that control stops responding.

The panel reads the state of your Mac only while it is open. PanelBar checks GitHub for a new version at launch and once a day, and asks before it installs anything. macOS may request Bluetooth access, which is used for that one switch.

The app was first released in December 2026, so it has little history behind it. It is a universal build for Apple silicon and Intel. PanelBar is signed with a certificate the developer made and is not notarized. Allow it in Privacy & Security after macOS blocks the first launch.
