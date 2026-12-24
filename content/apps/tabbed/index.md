---
name: "Tabbed"
summary: "Turns any Mac window into a tab; hold Command while dragging windows to group them."
category: "Productivity"
tags:
  - window-management
  - tabs
  - keyboard
repository: "https://github.com/ZimengXiong/tabbed"
website: "https://github.com/ZimengXiong/tabbed"
license: "MIT"
licenseUrl: "https://github.com/ZimengXiong/tabbed/blob/main/LICENSE"
download: "https://github.com/ZimengXiong/tabbed/releases/latest"
macos: "14"
arch: apple-silicon
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/ZimengXiong/tabbed/blob/main/README.md"
  - "https://github.com/ZimengXiong/tabbed/releases/tag/v0.1.1"
  - "https://github.com/ZimengXiong/tabbed"
  - "https://github.com/ZimengXiong/tabbed/blob/main/LICENSE"
  - "https://github.com/ZimengXiong/tabbed/releases/tag/v0.1.2"
---

Hold Command while you drag windows, and Tabbed collects them into a tab group. Any window can become a tab this way.

- Option and a number jump to that tab.
- Option-Tab moves forward through the group, and Option-Shift-Tab moves back.
- Other key bindings can be set in `~/.config/tabbed.toml`, which the app creates on first launch.

Tabbed needs the Accessibility permission to move windows. Grant it on first launch under Privacy & Security in System Settings.

Look at the signature before you install. Gatekeeper rejects the 0.1.2 build, because its signing certificate has been revoked. The Homebrew steps in the README end with `xattr -dr com.apple.quarantine`, a command that switches off the macOS check for this app. Building from source avoids the question.

The app runs on Apple silicon only and needs macOS 14 or later. It installs from the developer's tap, `ZimengXiong/tools`, or as a ZIP from GitHub, and it is under the MIT license.
