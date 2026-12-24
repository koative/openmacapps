---
name: "DevSwitcher2"
summary: "Menu bar tool that enhances Command-Tab and Command-` with window and app switchers, including project names from titles."
category: "Productivity"
tags:
  - window-management
  - keyboard-shortcuts
  - menu-bar
repository: "https://github.com/vaspike/DevSwitcher2"
website: "https://github.com/vaspike/DevSwitcher2"
license: "MIT"
licenseUrl: "https://github.com/vaspike/DevSwitcher2/blob/main/LICENSE"
download: "https://github.com/vaspike/DevSwitcher2/releases/latest"
macos: "12"
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/vaspike/DevSwitcher2"
  - "https://github.com/vaspike/DevSwitcher2/blob/main/LICENSE"
  - "https://github.com/vaspike/DevSwitcher2/releases/latest"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/vaspike/DevSwitcher2/main/DevSwitcher2/DevSwitcher2/AppIcon.icns"
    credit: "River Mao"
    license: "MIT (repository); upstream app icon, trademarks retained"
---

When you keep many windows open in the same app, DevSwitcher2 upgrades Command-` to jump between them and adds an optional Command-Tab switcher across apps. Hold the modifier keys and repeatedly press the trigger key to cycle. Add Shift to reverse. Press Escape to cancel, or click an item directly.

It requires macOS 12.0 or later and Accessibility permission, which the app guides you through at first launch, while the inter-app switcher starts off disabled. Turn it on manually in Preferences if you want it.

To keep crowded switchers readable, three title strategies show the first part, the last part, or text extracted using a custom separator. That surfaces project names for apps like Xcode and VS Code, and you can assign per-app rules by bundle ID. Custom hotkeys support conflict warnings, and hiding the menu bar icon still lets you reopen Preferences from Applications, Finder, or Spotlight.

Fresh installs default to a circular layout with a transparent outer ring and Graphite colors. Selecting the next item on open is enabled by default, and disabling it keeps the current window or app highlighted. The interface supports English and Simplified Chinese; switching languages takes effect after a restart.
