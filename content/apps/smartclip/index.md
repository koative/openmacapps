---
name: "SmartClip"
summary: "Keeps an encrypted history of copied text, links, code, images and file references, searchable from the menu bar."
category: "Productivity"
tags:
  - clipboard-manager
  - clipboard
  - encryption
  - menu-bar
  - privacy
alternativeTo:
  - paste
repository: "https://github.com/reathloo/smartClip"
website: "https://github.com/reathloo/smartClip"
license: "MIT"
licenseUrl: "https://github.com/reathloo/smartClip/blob/main/LICENSE"
download: "https://github.com/reathloo/smartClip/releases/latest"
macos: "14"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/reathloo/smartClip"
  - "https://github.com/reathloo/smartClip/blob/main/LICENSE"
  - "https://github.com/reathloo/smartClip/blob/main/PRIVACY.md"
  - "https://github.com/reathloo/smartClip/releases/tag/v0.6.0"
  - "https://pasteapp.io"
assets:
  - path: ./assets/icon.png
    source: https://github.com/reathloo/smartClip/blob/main/Resources/AppIcon.icns
    credit: reathloo
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

SmartClip records what you copy and lets you find it again from the menu bar or a global shortcut. Search by type, time, source app or favourites, then copy an entry back or have it pasted into the app you were using.

History covers text, links, email addresses, code, images and references to files. Files themselves are not copied, only their paths. Duplicates are merged, and a preview shows a file's type, size and modification date.

The stored contents are encrypted with AES-GCM under a key kept in the Keychain. Type, timestamps and the estimated source app stay unencrypted so the history can be sorted. Clipboard items marked as concealed, card numbers and common credential formats are masked, kept out of full-text search and deleted sooner; you can also tell SmartClip never to keep them.

- Excluded apps and a pause switch stop capture when you need it to.
- Favourites can be named and given their own retention, and entries can carry encrypted notes.
- QR codes and text in images can be recognised on your Mac.
- Nearby sharing sends one entry at a time to another Mac on the local network after both confirm a six-digit code.

Paste offers a similar history with iCloud sync between your devices. SmartClip stays on one Mac and keeps its data encrypted there.

The interface follows your macOS language in English, German, Simplified Chinese, Japanese or Korean. It needs macOS 14 or later on Apple silicon. The release is not notarized, so the first launch needs Open Anyway in Privacy and Security settings.
