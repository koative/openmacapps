---
name: "Sorty"
summary: "Suggests folders for messy files with an AI model, then moves them after you review the plan."
category: "Utilities"
tags:
  - "files"
  - "organization"
  - "automation"
  - "finder"
  - "model-providers"
repository: "https://github.com/sorty-organizer/Sorty"
website: "https://sorty-organizer.github.io/Sorty/"
license: "GPL-3.0"
licenseUrl: "https://github.com/sorty-organizer/Sorty/blob/main/LICENSE"
download: "https://github.com/sorty-organizer/Sorty/releases/latest"
freeDownload: true
macos: "15"
arch: "both"
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/sorty-organizer/Sorty"
  - "https://github.com/sorty-organizer/Sorty/releases/tag/v1.3.1"
  - "https://sorty-organizer.github.io/Sorty/"
  - "https://github.com/sorty-organizer/Sorty/blob/main/README.md"
  - "https://github.com/sorty-organizer/Sorty/blob/main/SECURITY.md"
  - "https://github.com/sorty-organizer/Sorty/blob/main/LICENSE"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/sorty-organizer/Sorty/blob/main/Resources/AppIcon.icns", "credit": "Sorty contributors", "license": "GPL-3.0; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Point Sorty at a crowded folder and an AI model proposes a set of subfolders with a place for each file. You read the plan, change what looks wrong and apply it. Every run is kept in a history that can put the files back.

You choose the model. Apple's on-device model works on macOS 26 with Apple Intelligence, and Ollama runs others locally. OpenAI, Anthropic, Gemini, Groq, OpenRouter and compatible services work with your own API key.

- Watched folders are tidied in the background as new files arrive.
- Personas and exclusion rules steer the result for a photographer, a student or a developer.
- Corrections you make are remembered in an encrypted profile and shape later suggestions.
- Duplicate files are listed for review.
- A Finder extension starts a run from the right-click menu.

What leaves the Mac depends on that choice. With a cloud model, Sorty sends folder structure and file details to the provider, and Deep Scan adds excerpts of file contents. Local models keep all of it on the Mac. Try a folder you have backed up first, because a run can move hundreds of files.

Version 1.3.1 is a universal app for macOS 15 or later. It is ad-hoc signed and not notarized. The README tells you to clear the quarantine flag with a `sudo xattr` command, which switches off Gatekeeper's check for that copy; Open Anyway in Privacy & Security is the narrower route.
