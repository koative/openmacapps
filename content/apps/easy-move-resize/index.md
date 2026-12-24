---
name: "Easy Move+Resize"
summary: "Moves or resizes any window when you hold modifier keys and drag anywhere inside it, like many Linux desktops."
category: "Productivity"
tags: ["window-management", "window-manager", "mouse", "menu-bar", "native"]
repository: "https://github.com/dmarcotte/easy-move-resize"
website: "https://github.com/dmarcotte/easy-move-resize"
license: "MIT"
licenseUrl: "https://github.com/dmarcotte/easy-move-resize/blob/main/LICENSE.txt"
download: "https://github.com/dmarcotte/easy-move-resize/releases"
notarized: true
homebrew: "easy-move+resize"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
sources: ["https://github.com/dmarcotte/easy-move-resize", "https://github.com/dmarcotte/easy-move-resize/blob/main/LICENSE.txt", "https://github.com/dmarcotte/easy-move-resize/releases"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/dmarcotte/easy-move-resize/blob/main/easy-move-resize/Images.xcassets/AppIcon.appiconset/icon_256x256.png", "credit": "Daniel Marcotte and Easy Move+Resize contributors", "license": "MIT; upstream project asset, trademarks retained"}]
---

Hold Command and Control, then drag anywhere inside a window with the left mouse button to move it or the right button to resize it. There is no need to hit the title bar or a narrow border. The resize direction follows whichever corner or edge sits closest to where you click, copying behavior from X11 and Linux window managers.

From the menu bar icon, you can change the required modifier keys, and every selected key must be held together. You can switch resizing to the middle mouse button, raise background windows to the front during a drag, or reset settings to defaults. Toggle the app off globally with Disabled. You can also turn it off for a specific app after using Easy Move+Resize on it.

The app needs Accessibility permission to move and resize other windows. Current GitHub releases ship as signed, notarized zip archives, and you can also install the Homebrew cask. If macOS blocks a build or Accessibility stops working, the README links to troubleshooting threads.
