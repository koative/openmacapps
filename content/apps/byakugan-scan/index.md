---
name: "Byakugan Scan"
summary: "Menu bar tool that reads text, QR codes and barcodes from a selected screen area with Apple Vision, without temp files."
category: "Utilities"
tags:
  - ocr
  - screen-capture
  - qr-code
  - barcode
  - menu-bar
repository: "https://github.com/halcyon-past/byakugan-scan"
website: "https://byakugan-scan.aritro.cloud"
license: "Apache-2.0"
licenseUrl: "https://github.com/halcyon-past/byakugan-scan/blob/main/LICENSE"
download: "https://github.com/halcyon-past/byakugan-scan/releases/latest"
macos: "14"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/halcyon-past/byakugan-scan"
  - "https://github.com/halcyon-past/byakugan-scan/blob/main/LICENSE"
  - "https://github.com/halcyon-past/byakugan-scan/releases"
  - "https://byakugan-scan.aritro.cloud"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/halcyon-past/byakugan-scan/main/ByakuganScan/Resources/Assets.xcassets/AppIcon.appiconset/icon_1024x1024.png"
    credit: "Aritro Saha"
    license: "MIT; upstream app icon, trademarks retained"
---

Press Command-Shift-2 and drag a box over a paused video or image to copy its text to your clipboard. Byakugan Scan uses Apple Vision for text, QR codes, and barcodes, with separate global shortcuts for each mode and Escape to cancel. You can also trigger scans from Raycast, Alfred, BetterTouchTool, Stream Deck, or Shortcuts through `byakugan://` URLs.

Byakugan Scan requires macOS 14 or later and Screen Recording permission in System Settings before it can capture any region. It checks that permission quietly to avoid repeating system prompts. Building from source also requires Xcode 15, Swift 6, and XcodeGen.

Beyond plain text, Byakugan Scan detects table layouts and formats them as Markdown tables or CSV. It rejoins hyphenated words split across line breaks and lets you preserve line breaks, join paragraphs, or append scans to the clipboard. A floating HUD pill shows word and character counts plus actions for links, emails, and phone numbers, paired with selectable shutter or system sounds.

Captures go straight to memory instead of temporary disk files, and scan history stays locally in `~/Library/Application Support/ByakuganScan/history.json`. The developer says the app has no network client entitlements, no analytics SDKs, and no external Swift package dependencies. Homebrew and GitHub both offer it. The download is not notarized, so macOS blocks the first launch until you allow it in System Settings.
