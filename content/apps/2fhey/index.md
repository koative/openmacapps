---
name: "2FHey"
summary: "Detects verification codes arriving in Messages and copies them to the clipboard, with optional auto-paste."
category: "Productivity"
tags:
  - two-factor
  - clipboard
  - menu-bar
  - messaging
repository: https://github.com/SoFriendly/2fhey
website: https://2fhey.com
license: CC0-1.0
licenseUrl: https://github.com/SoFriendly/2fhey/blob/main/LICENSE
download: https://2fhey.com
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/SoFriendly/2fhey
  - https://github.com/SoFriendly/2fhey/blob/main/LICENSE
  - https://2fhey.com
  - https://sofriendly.gumroad.com/l/2fhey
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/SoFriendly/2fhey/main/AppIcon.icon/Assets/2fa%202.png
    credit: "SoFriendly and 2FHey contributors"
    license: "CC0-1.0 repository asset (Icon Composer artwork layer); name and logo retained by the project"
---

When a two-factor text arrives in iMessage or SMS, 2FHey pulls out the code, copies it to your clipboard, and shows a notification overlay. It checks incoming messages for keywords like verification, code, OTP, or PIN, and it identifies sending services such as Google, Apple, or banks when it can.

- Extracts 4-8 digit codes, spaced or dashed numbers, alphanumeric codes, Google-format codes like G-12345, and Chinese bracketed codes.
- Pastes the detected code automatically if you enable auto-paste, or leaves it ready on your clipboard.
- Resyncs recent messages and copies the latest code with Shift+Command+E; you can disable that shortcut in Settings if it conflicts with other apps.
- Matches multilingual texts across English, French, Spanish, Portuguese, German, and Chinese by merging keywords from all language files together.

You need to grant Full Disk Access so 2FHey can read the Messages database, plus Accessibility permission for auto-paste and the global keyboard shortcut. Downloads come from 2fhey.com via Gumroad, and the source code is under the CC0-1.0 license.

On each launch, the app contacts raw.githubusercontent.com in the background to fetch updated language files and custom service patterns without requiring a new app release. It caches those downloads in ~/Library/Caches/OTPKeywords/ and falls back to cached or bundled files whenever GitHub is unreachable.
