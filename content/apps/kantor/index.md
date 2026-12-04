---
name: "Kantor"
summary: "Opens, edits and saves Excel, Word and PowerPoint files in three small apps, Sheets, Docs and Slides, plus a PDF viewer."
category: "Productivity"
tags: ["office", "spreadsheets", "documents", "presentations", "cross-platform"]
alternativeTo: ["microsoft-office"]
repository: "https://github.com/dzulfikar08/kantor"
website: "https://kantor.paparanai.id"
license: "AGPL-3.0"
licenseUrl: "https://github.com/dzulfikar08/kantor/blob/main/LICENSE"
download: "https://github.com/dzulfikar08/kantor/releases/latest"
macos: "11"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/dzulfikar08/kantor"
  - "https://github.com/dzulfikar08/kantor/blob/main/LICENSE"
  - "https://github.com/dzulfikar08/kantor/releases/tag/v0.39.0"
  - "https://kantor.paparanai.id"
  - "https://www.microsoft.com/en-us/microsoft-365"
assets:
  - path: ./assets/icon.png
    source: https://github.com/dzulfikar08/kantor/releases/download/v0.39.0/Kantor-0.39.0.dmg
    credit: Kantor contributors
    license: AGPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Kantor opens the Office files people send you and saves them back in the same format. It is one app with three parts. Sheets edits `.xlsx` workbooks, with formulas computed by the IronCalc engine. Docs edits `.docx` documents, and Slides edits and presents `.pptx` decks. PDFs open in a viewer that adds comments, stamps, form filling and signatures, though not text edits.

Older and open formats come in too. Sheets imports `.xls`, `.xlsb`, `.ods` and CSV, Docs imports `.doc`, `.rtf` and `.odt`, and Slides imports `.ppt` and `.odp`. All three export PDF. Parts of a file that Kantor cannot show yet are kept byte for byte when you save, and password-protected files stay protected.

- Recovery copies of unsaved documents are kept while you work.
- Files can be opened from and saved to Nextcloud, ownCloud or any WebDAV server, with lock handling and offline saves.
- AI commands are off until you pick a provider, which can be your own API key or a local Ollama model.
- A `kantor` command and an MCP mode let scripts and AI agents work with documents.

It is written in Rust on GPUI, the interface framework behind the Zed editor. The project is early: formatting and layout are still being checked against real-world files, and SmartArt editing covers only some layouts.

Microsoft Office is the suite whose formats Kantor targets. Kantor is much smaller, open source and needs no Microsoft account, but it lacks many of Office's features.

The Mac app needs macOS 11 or later and ships as a Universal build, signed and notarized, that updates itself after checking a signed manifest.
