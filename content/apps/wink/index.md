---
name: "Wink"
summary: "Binds global keyboard shortcuts to launch, focus, hide, or cycle windows of individual apps."
category: "Utilities"
tags:
  - keyboard-shortcuts
  - app-switcher
  - menu-bar
repository: "https://github.com/hey-yvan/Wink"
website: "https://wink.aixie.de"
license: "MIT"
licenseUrl: "https://github.com/hey-yvan/Wink/blob/main/LICENSE"
download: "https://github.com/hey-yvan/Wink/releases/latest"
macos: "15"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/hey-yvan/Wink"
  - "https://github.com/hey-yvan/Wink/blob/main/LICENSE"
  - "https://github.com/hey-yvan/Wink/releases/latest"
  - "https://wink.aixie.de"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/hey-yvan/Wink/main/Sources/Wink/Resources/AppIcon.icns"
    credit: "Wink contributors"
    license: "MIT; upstream app icon, trademarks retained"
---

Assign a global shortcut to an app so Wink launches it, focuses it, or hides it when it is already in front. Bind letters, function keys, arrows, or Space with normal modifiers or a Caps Lock Hyper key, and hold Hyper to view your cheat sheet.

Repeat presses cycle through a target app's windows, including minimized ones, with a HUD, and holding the shortcut opens a window picker. A separate shortcut opens a search palette for installed apps.

- Exception rules pause capture in virtual machines or remote desktops, and Secure Input degradation shows in the menu bar.
- Focus Filters switch profiles or pause bindings during a macOS Focus mode, then restore your previous profile.
- Shortcuts actions and a restricted `wink://` URL scheme let scripts drive Wink, validating installed bundle IDs.
- You can import and export `.winkrecipe` shortcut sets, launch at login, and update in-app via Sparkle.

Wink requires macOS 15 or later, Accessibility permission, and Input Monitoring for Hyper or Fn+F-row bindings. The release DMG is ad-hoc signed and not notarized, so first launch needs Open Anyway in Privacy & Security. Activation relies on SkyLight, a private macOS API, and building from source needs Swift 6. Usage data in the Insights tab stays on your Mac.
