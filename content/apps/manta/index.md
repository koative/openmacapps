---
name: "Manta"
summary: "Desktop invoicing app with customizable templates, custom invoice statuses and PDF export; financial data stays local."
category: "Productivity"
tags:
  - invoicing
  - finance
  - cross-platform
repository: "https://github.com/hql287/Manta"
website: "https://github.com/hql287/Manta"
license: "LGPL-3.0"
licenseUrl: "https://github.com/hql287/Manta/blob/master/LICENSE"
download: "https://github.com/hql287/Manta/releases"
macos: "10.9"
freeDownload: true
maintenance: "unmaintained"
maintenanceNote: "No release since March 2018."
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/hql287/Manta"
  - "https://github.com/hql287/Manta/blob/master/LICENSE"
  - "https://github.com/hql287/Manta/releases"
assets:
  - path: ./assets/icon.png
    source: https://github.com/hql287/Manta/releases/download/v1.1.4/Manta-1.1.4-mac.zip
    credit: Manta contributors
    license: LGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Build invoices, estimates, and receipts from customizable templates without setting up a web account. Manta turns fields on or off per form and saves your choices as defaults, so repeat billing takes less editing. You can drag line items into order, attach SVG logos for sharp printing, assign custom invoice statuses, and export PDFs for print or email. Profile changes appear immediately in templates, and the app supports German date formatting alongside translations managed through Crowdin.

Unlike web invoicing tools, Manta runs as an Electron app directly on your Mac without needing a server or an internet connection. The developer says it does not touch your data and that financial information stays on your computer. The release notes also mention built-in auto-updates.

Manta requires macOS 10.9 or later and also ships Windows and Linux builds. The README describes the project as beta software. Its latest packaged release is from March 2018, even though the repository received a push in February 2025. If you want to modify or run the source yourself, clone the repository and start it with yarn.
