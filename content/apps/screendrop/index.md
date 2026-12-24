---
name: Screendrop
summary: Screenshots, screen recordings and quick video messages with annotation, on-device OCR and optional self-hosted sharing.
category: Media
tags:
  - screenshots
  - screen-recording
  - annotation
  - ocr
  - menu-bar
  - screenshot-tool
  - screen-recorder
alternativeTo:
  - cleanshot
  - snagit
  - loom
  - descript
repository: https://github.com/fayazara/Screendrop
website: https://github.com/fayazara/Screendrop
license: CC0-1.0
licenseUrl: https://github.com/fayazara/Screendrop/blob/main/LICENSE
download: https://github.com/fayazara/Screendrop/releases
macos: "26.4"
homebrew: "screendrop"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/fayazara/Screendrop
  - https://github.com/fayazara/Screendrop/blob/main/LICENSE
  - https://github.com/fayazara/Screendrop/releases
assets:
  - path: ./assets/icon.png
    source: https://github.com/fayazara/Screendrop/releases/download/v0.35.3/Screendrop.dmg
    credit: fayazara and Screendrop contributors
    license: CC0-1.0 repository; icon extracted unmodified from the official app bundle (Screendrop.icns)
---

Hit Option-3 to capture a screen area, Option-4 to open the recording picker, or Option-5 to copy on-screen text directly to your clipboard. New captures dock on a screen-edge shelf where you can copy, drag, pin, compress, annotate, upload, or delete them. All five global shortcuts are customizable in Settings.

Every screenshot and recording lands in a local Library with quick previews, filters, and non-destructive editing. Screenshot edits stay in .screendrop sidecar files, while recordings keep raw screen and camera masters separate so later timeline cuts never flatten the original footage.

- On-device OCR reads selected text in reading order without saving an image, and Library analysis indexes text, apps, and visually similar shots locally.
- Annotation tools include drawing, cropping, backgrounds, borders, watermarks, perspective mockups, and Smart Redaction for sensitive text.
- Recordings support external and Continuity cameras, separate microphone and system audio tracks, a notch-native teleprompter, and transcript-based cutting.
- Automation works through Apple Shortcuts, Siri, Spotlight, a Raycast extension, and a local MCP server for AI agents.

Screendrop requires macOS 26.4 or newer and updates through Sparkle or Homebrew. The project warns that active development brings rough edges and occasional breaking changes. Screendrop is a free, self-hostable Loom alternative: OCR, Library analysis, and teleprompter tracking stay on-device, while cloud sharing uses your own Cloudflare account.
