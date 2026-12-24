---
name: "SuperCorners"
summary: "Turns screen corners and edge zones into triggers for apps, shortcuts, scripts, hotkeys, and system commands."
category: "Utilities"
tags:
  - mouse
  - automation
  - customization
  - launcher
repository: "https://github.com/daniyalmaster693/SuperCorners"
website: "https://supercorners.vercel.app"
license: "GPL-3.0"
licenseUrl: "https://github.com/daniyalmaster693/SuperCorners/blob/main/License"
download: "https://github.com/daniyalmaster693/SuperCorners/releases/latest"
macos: "13"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - "https://github.com/daniyalmaster693/SuperCorners"
  - "https://github.com/daniyalmaster693/SuperCorners/blob/main/License"
  - "https://github.com/daniyalmaster693/SuperCorners/releases/latest"
  - "https://supercorners.vercel.app"
assets:
  - path: ./assets/icon.png
    source: "https://raw.githubusercontent.com/daniyalmaster693/SuperCorners/main/SuperCorners/Assets.xcassets/AppIcon.appiconset/icon_512x512.png"
    credit: "Daniyal Master and SuperCorners contributors"
    license: "GPL-3.0 repository asset; app name and icon retained by Daniyal Master and SuperCorners contributors"
---

Move your pointer into a screen corner or the middle of an edge, and SuperCorners fires an action you picked. You can keep one global setup or build separate action sets for different frontmost apps, each with its own trigger rules.

Every action set lives in a local JSON config file created on first launch, and a button in settings reveals it in Finder. You can require a modifier key to avoid accidental hits, click to trigger, or fire actions from the menu bar. An ignored-app list lets you skip any `.app` you choose.

- Launch apps, open files, folders, or websites from any corner or edge zone.
- Run Shortcuts, AppleScripts, terminal commands, or in-app actions, and simulate keyboard shortcuts.
- Show toast notifications (including terminal command outputs and errors), visual overlays, or play sound effects when a trigger fires.
- Adjust corner and zone sensitivity separately, and set trigger delay in 0.1-second steps from 0 to 5 seconds.

SuperCorners requires macOS 13 or later. Certain system actions need Accessibility permission. The app is not signed. Because the app is not signed, macOS may warn on first launch; click Done and choose Open Anyway in System Settings under Privacy & Security. The project also offers a Homebrew cask from its own tap, whose instructions include removing the macOS quarantine attribute.
