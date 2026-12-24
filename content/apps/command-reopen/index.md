---
name: "Command Reopen"
summary: "Brings back minimized or closed windows when you switch to an app with Cmd+Tab."
category: "Utilities"
tags:
  - window-management
  - keyboard-shortcuts
  - menu-bar
repository: "https://github.com/Feng6611/mac-command-reopen"
website: "https://commandreopen.com"
license: "MIT"
licenseUrl: "https://github.com/Feng6611/mac-command-reopen/blob/main/LICENSE"
download: "https://github.com/Feng6611/mac-command-reopen/releases/latest"
macos: "13"
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Feng6611/mac-command-reopen"
  - "https://github.com/Feng6611/mac-command-reopen/blob/main/LICENSE"
  - "https://github.com/Feng6611/mac-command-reopen/releases/download/1.2.1/Command.Reopen.zip"
  - "https://commandreopen.com"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/Feng6611/mac-command-reopen/releases/download/1.2.1/Command.Reopen.zip"
    credit: "Chen (Feng6611)"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Cmd+Tab to switch back to an app whose last window you minimized or closed, and Command Reopen asks that app to show a window again. It works with the built-in macOS switcher and adds no overlay or custom window list. When no visible window exists, it sends the same reopen request macOS sends when you click the app's Dock icon.

The free direct build comes from GitHub. The Mac App Store version adds automatic updates, a seven-day free trial, and a one-time $9.99 purchase. Neither build requires permissions by default. The direct build adds optional Advanced Window Restore, which uses Accessibility permission to restore minimized windows itself, including for some apps that ignore the reopen request.

- Returns focus to your previous app when you close or minimize an app's last window.
- Keeps default macOS Cmd+Tab behavior for apps you add to Excluded Apps.
- Lets you hide the menu bar icon while it runs in the background.
- Adds options in the direct build to restore all minimized windows and cycle windows from a Dock click.

Command Reopen requires macOS 13 or later. Every app decides whether to answer the reopen request, so not every switch opens a window. Window handling stays on your Mac. Both builds send anonymous product analytics (the GitHub build since version 1.5.5); the developer says these exclude app names, window titles, and personal data. The download is signed and notarized by Apple.
