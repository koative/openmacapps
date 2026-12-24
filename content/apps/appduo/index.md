---
name: 'AppDuo'
summary: "Clones Mac apps into separate copies with their own names, icons, and data so multiple accounts run side by side."
category: 'Utilities'
tags:
  - app-management
  - profiles
repository: https://github.com/tamia6/AppDuo
website: https://tamia6.github.io/AppDuo/en/
license: 'GPL-3.0'
licenseUrl: https://github.com/tamia6/AppDuo/blob/main/LICENSE
download: https://github.com/tamia6/AppDuo/releases
arch: both
notarized: false
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/tamia6/AppDuo
  - https://github.com/tamia6/AppDuo/blob/main/LICENSE
  - https://github.com/tamia6/AppDuo/releases
  - https://tamia6.github.io/AppDuo/en/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/tamia6/AppDuo/main/Sources/CloneCore/Resources/AppIcon.icns
    credit: 'tamia6 and AppDuo contributors'
    license: 'GPL-3.0 repository asset; project name and icon retained by the author'
---

When you need two accounts open in the same Mac app, AppDuo clones the installed app with its own name, icon, and data folder. Each copy keeps separate notifications and Dock unread badges if the target app allows it.

Pick a hard clone that copies and re-signs the bundle, or a soft clone that wraps the original with a launcher. Hard clones rename main and helper executables unless a rule preserves the original name, letting compatible proxy clients route copies separately after you verify matching. Override YAML rules, set launch arguments, change the app language, and configure HTTP, HTTPS, or SOCKS5 proxies with Keychain passwords. A native command-line tool checks your environment and manages clones without storing plain-text proxy passwords.

Cloned copies live in ~/AppDuo/ and stay separate from the original data. On launch, AppDuo flags hard clones of updated apps with an upgrade button, building a temporary copy and swapping it in while keeping your data. Closing the last window quits the app, with no menu bar icon.

The app interface is in Chinese, though cloned apps support other languages. Prebuilt Apple silicon and Intel downloads are ad-hoc signed and not notarized, so Gatekeeper warns on first launch until you approve the app in System Settings. Cloning needs Apple clang and codesign, and building from source requires macOS 14 or newer with Swift 6. Third-party app updates can break clone patches. On launch, builds check signed Sparkle feeds for updates.
