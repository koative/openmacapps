---
name: "ClipRecallBar"
summary: "Keyboard-first clipboard history in the menu bar: filter as you type, then paste the match with Return."
category: "Productivity"
tags:
  - clipboard-manager
  - menu-bar
  - native
alternativeTo:
  - paste
repository: "https://github.com/turhe123/clip-recall-bar"
website: "https://turhe123.github.io/clip-recall-bar/"
license: "MIT"
licenseUrl: "https://github.com/turhe123/clip-recall-bar/blob/main/LICENSE"
download: "https://github.com/turhe123/clip-recall-bar/releases/latest"
macos: "14"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/turhe123/clip-recall-bar"
  - "https://github.com/turhe123/clip-recall-bar/blob/main/LICENSE"
  - "https://github.com/turhe123/clip-recall-bar/releases/latest"
  - "https://turhe123.github.io/clip-recall-bar/"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/turhe123/clip-recall-bar/HEAD/Sources/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png"
    credit: "Or Davidai Bachar"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Shift-Command-V from any app to open a floating search panel near your pointer, type a few letters, and hit Return to paste an earlier copy. ClipRecallBar sits in the menu bar with no Dock icon, captures plain text, rich text, file URLs and images, and moves duplicates to the top. Substring matches rank ahead of fuzzy matches. Option-Return pastes plain text, Command-1 through Command-9 paste rows directly, Command-P pins entries so they survive Clear History, and Delete removes items.

The app needs macOS 14 or later, and the release is ad-hoc signed without notarization. Gatekeeper blocks the first launch until you run `xattr -cr /Applications/ClipRecallBar.app` and choose Open from the right-click menu. Pasting straight into other apps also requires Accessibility permission; without it, choosing an item copies it and you press Command-V.

History holds 20 to 999 items (default 200), skipping text over 1 MB and images over 10 MB. You can pause capture, ignore apps by bundle identifier, and turn on Launch at login. Compared with Paste, ClipRecallBar is MIT-licensed and asks for no account.

Everything stays locally in `~/Library/Application Support/ClipRecallBar/` with no network calls, analytics, or third-party dependencies. Copies marked concealed or transient, used by most password managers, are skipped; Settings lets you turn off the concealed check. The README notes it was generated with Claude Code and has less human review.
