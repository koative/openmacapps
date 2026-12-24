---
name: "ActionHalo"
summary: "Circular pop-up menu that appears after you select text: click an action, or press, drag and release to run it."
category: "Productivity"
tags:
  - radial-menu
  - productivity
  - customization
  - menu-bar
alternativeTo:
  - popclip
repository: "https://github.com/Wooden-Robot/ActionHalo"
website: "https://github.com/Wooden-Robot/ActionHalo"
license: "MIT"
licenseUrl: "https://github.com/Wooden-Robot/ActionHalo/blob/main/LICENSE"
download: "https://github.com/Wooden-Robot/ActionHalo/releases/latest"
macos: "12"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Wooden-Robot/ActionHalo"
  - "https://github.com/Wooden-Robot/ActionHalo/blob/main/LICENSE"
  - "https://github.com/Wooden-Robot/ActionHalo/releases/latest"
  - "https://www.popclip.app/guide/"
  - "https://www.popclip.app/guide/actions"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/Wooden-Robot/ActionHalo/main/Sources/App/Resources/AppIcon.icns"
    credit: "woodenrobot"
    license: "MIT; upstream app icon, trademarks retained"
---

Select some text, release the mouse, and ActionHalo draws a ring of actions around it. Click a slice, or press again, drag to one and let go. A hotkey can also open the ring, which you then steer with the arrow keys and Return.

Built-in actions copy, cut, delete, search the web, translate, look words up in Dictionary, open links and reveal file paths in Finder. Plugins add more:

- Bundled searches for Google, GitHub, Telegram and others
- Your own URL, key-combo, AppleScript or shell actions, made in a visual editor
- Shell and iTerm2 runners, which are disabled until you turn them on

You can set how many slices a page holds, change the ring's opacity, pick a heavier GTA-style look and list apps where it should stay away. Web searches send the selected text to the site you choose.

PopClip shows its actions as a bar over the selection, while ActionHalo arranges them in a circle built around the press-and-drag motion.

It runs on macOS 12 or later, on Apple silicon and Intel. Grant Accessibility access so it can read selections. In apps that hide selected text from Accessibility, it sends Command-C and then restores your clipboard. Community builds are not notarized, so you may need Open Anyway in Privacy & Security, and permissions can need granting again after an update.
