---
name: "QuickPass"
summary: "Opens a search bar over any app for the logins in Apple Passwords, then copies or types the username, password or code."
category: "Utilities"
tags:
  - passwords
  - keyboard-shortcuts
  - menu-bar
  - two-factor
repository: "https://github.com/jessekhach/QuickPass"
website: "https://github.com/jessekhach/QuickPass"
license: "GPL-3.0"
licenseUrl: "https://github.com/jessekhach/QuickPass/blob/main/LICENSE"
download: "https://github.com/jessekhach/QuickPass/releases/latest"
macos: "15"
arch: both
notarized: true
freeDownload: true
homebrew: "jessekhach/tap/quickpass"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/jessekhach/QuickPass"
  - "https://github.com/jessekhach/QuickPass/blob/main/LICENSE"
  - "https://github.com/jessekhach/QuickPass/releases/tag/v0.1.6"
  - "https://github.com/jessekhach/homebrew-tap/blob/main/Casks/quickpass.rb"
assets:
  - path: ./assets/icon.png
    source: https://github.com/jessekhach/QuickPass/blob/main/Resources/Assets.xcassets/AppIcon.appiconset/icon_256@1x.png
    credit: QuickPass contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

QuickPass puts a keyboard shortcut in front of Apple Passwords. Press Control-Option-Space in any app, type part of a site name, and a floating search bar lists the matching logins. Separate shortcuts copy the username, the password or the current verification code, and Command-Return types the username and password into the app you came from.

Over Safari, Chrome, Arc, Brave, Edge or Vivaldi it suggests the login for the site in the front tab. Firefox does not share the tab address, so there the suggestion is missing. A generator makes passphrases, random strings or PINs, and a short form saves a new login into Passwords.

Apple offers no public interface to Passwords, so QuickPass drives the Passwords app through the Accessibility API and needs that permission. Touch ID prompts come from Passwords itself. A macOS update that changes the Passwords window can break QuickPass until it catches up. The developer says passwords and codes are never written to disk, and copied secrets are marked so clipboard managers skip them and cleared after 60 seconds.

QuickPass needs macOS 15 or later and runs on Apple silicon and Intel Macs. Version 0.1.6 is signed and notarized, and a Homebrew tap from the developer installs it too.
