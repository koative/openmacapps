---
name: "ClipHistory"
summary: "Free clipboard history for text and images, opened from one hotkey and stored encrypted on your Mac."
category: "Utilities"
tags:
  - clipboard
  - clipboard-manager
  - menu-bar
  - keyboard-shortcuts
alternativeTo:
  - paste
repository: "https://github.com/weiykong/ClipHistory"
website: "https://weiykong.github.io/ClipHistory/"
license: "MIT"
licenseUrl: "https://github.com/weiykong/ClipHistory/blob/main/LICENSE"
download: "https://github.com/weiykong/ClipHistory/releases/latest"
macos: "14"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/weiykong/ClipHistory"
  - "https://github.com/weiykong/ClipHistory/blob/main/LICENSE"
  - "https://github.com/weiykong/ClipHistory/releases/latest"
  - "https://weiykong.github.io/ClipHistory/"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/weiykong/ClipHistory/releases/download/v1.3.4/ClipHistory.dmg"
    credit: "weiykong (ClipHistory)"
    license: "MIT; upstream app icon, trademarks retained"
---

Hit Command-Shift-V from any app to pull up copied text and images right at your cursor without stealing focus. ClipHistory stores plain text and full-resolution images up to 4096 pixels on the longest side and 5 MB per clip. Re-copying an existing item moves it back to the top instead of creating duplicates.

- Search filters entries by content and source app name, and each row shows the source app icon.
- Pinned clips stay at the top ahead of unpinned history unless pinned items exceed your Max Items limit.
- Items marked concealed, transient, or auto-generated are skipped before recording, and you can exclude specific apps from launch onward.
- Disk storage uses AES-256-GCM encryption with a device-only key kept in the macOS Keychain.

Unlike Paste, ClipHistory does not sync history through iCloud and is marked feature-complete in maintenance-only mode. The app needs macOS 14 or later and Accessibility permission during onboarding. There is no analytics SDK, though Check for Updates is enabled by default and queries the public GitHub Releases API at launch without sending clipboard data. You can turn that check off in Settings.

The release DMG is ad-hoc signed without an Apple Developer ID, so Gatekeeper blocks the first launch. Run `xattr -d com.apple.quarantine /Applications/ClipHistory.app` in Terminal before opening it.
