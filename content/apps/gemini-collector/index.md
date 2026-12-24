---
name: "Gemini Collector"
summary: "Backs up Google Gemini chats, attachments, and generated media locally for offline browsing and export."
category: "AI"
tags:
  - backup
  - chat
  - ai-client
repository: "https://github.com/FirenzeLor/gemini-collector"
website: "https://github.com/FirenzeLor/gemini-collector"
license: "AGPL-3.0-only"
licenseUrl: "https://github.com/FirenzeLor/gemini-collector/blob/main/LICENSE"
download: "https://github.com/FirenzeLor/gemini-collector/releases/latest"
macos: "12"
arch: apple-silicon
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - "https://github.com/FirenzeLor/gemini-collector"
  - "https://github.com/FirenzeLor/gemini-collector/blob/main/LICENSE"
  - "https://github.com/FirenzeLor/gemini-collector/releases/latest"
  - "https://github.com/FirenzeLor/gemini-collector/blob/main/COMMERCIAL-LICENSE.md"
assets:
  - path: ./assets/icon.png
    source: "https://raw.githubusercontent.com/FirenzeLor/gemini-collector/main/src-tauri/icons/icon.png"
    credit: "FirenzeLor"
    license: "AGPL-3.0-only repository asset; app name and icon retained by FirenzeLor"
---

Pull your Google Gemini history into an offline local archive instead of relying on Google Takeout. It saves conversation text, uploaded attachments, Deep Research reports, Canvas files, and generated images, music, and video.

Gemini Collector supports multiple accounts with incremental updates, resumable transfers, and a timeline for navigating long histories. Inside the app, it renders Markdown, syntax-highlighted code, and LaTeX math with automatic light or dark theme switching, and right-clicking deletes individual conversations. You can filter exports by time range (all, last 3 days, 7 days, or 1 month) and preview file count and size. Output formats include raw data, Kelivo, and split Kelivo packages for iOS.

The Mac build requires macOS 12 or later on Apple silicon. You also need Google Chrome installed and signed in to Gemini. If macOS shows an unverified developer warning, click Open Anyway in Privacy & Security; if it says the app is damaged, run xattr -cr /Applications/gemini-collector.app.

On macOS, Gemini Collector reads local Chrome cookies to authorize with Gemini. The developer says synced content stays on your machine with no third-party servers or extra account registration. It is AGPL-3.0, with a separate commercial license offered for proprietary or hosted use.
