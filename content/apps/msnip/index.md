---
name: "MSnip"
summary: "Takes scrolling screenshots, records the screen and translates or extracts text inside a capture."
category: "Utilities"
tags:
  - screenshots
  - screenshot-tool
  - screen-recorder
  - ocr
  - translation
  - annotation
  - menu-bar
alternativeTo:
  - cleanshot
  - snipaste
repository: "https://github.com/xy-tuoren/MSnip"
website: "https://msnip.online"
license: "PolyForm-Noncommercial-1.0.0"
sourceAvailability: "source-available"
licenseNotes: "PolyForm Noncommercial 1.0.0: anyone may use, change and share MSnip for noncommercial purposes such as personal use, study, research and nonprofit work. Commercial use needs separate permission from the author. This is not an open-source licence."
licenseUrl: "https://github.com/xy-tuoren/MSnip/blob/main/LICENSE"
download: "https://github.com/xy-tuoren/MSnip/releases/latest"
freeDownload: true
macos: "14"
arch: both
notarized: false
featured: false
added: "2026-12-23"
verified: "2026-12-23"
screenshots: []
sources:
  - "https://github.com/xy-tuoren/MSnip"
  - "https://github.com/xy-tuoren/MSnip/blob/main/LICENSE"
  - "https://github.com/xy-tuoren/MSnip/releases/tag/v1.5.3"
  - "https://msnip.online"
assets:
  - path: ./assets/icon.png
    source: https://github.com/xy-tuoren/MSnip/blob/main/docs/msnip-icon.png
    credit: MSnip contributors
    license: PolyForm-Noncommercial-1.0.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

MSnip captures part of the screen with Option+A and puts the editing tools right next to the selection. Option+F starts a scrolling capture that follows the page in either direction, vertically or sideways, with a live preview of the stitched image.

- Recordings are saved as MP4 or GIF. You can draw while recording and trim the result.
- Text recognition works offline, and a captured table can be copied as Markdown.
- Translation is painted over the original text in the image. Apple's offline translation needs macOS 15, and online engines are optional.
- One click masks keys, email addresses and similar details on the Mac.
- Pinned captures float above other windows, and their text can still be selected.
- A small bar can appear over selected text with actions such as translate, search and open link.

CleanShot X also covers scrolling captures and recording, and it can upload a capture to its own cloud for sharing. MSnip works with local files. Snipaste shares the idea of pinning images to the screen, without video.

Screen Recording permission is required. Accessibility is optional and enables the selection bar, automatic scrolling and pasting back into a text field. When an app hides its selection, MSnip may copy the text for a moment and then restore the clipboard. If you connect an online translation or language model, the text or image goes to that service.

Version 1.5.3 comes in separate builds for Apple silicon and Intel and needs macOS 14 or later. Both are ad-hoc signed and not notarized, so macOS asks for approval at first launch. English and Chinese are supported.
