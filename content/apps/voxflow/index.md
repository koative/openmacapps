---
name: "VoxFlow"
summary: "System-wide dictation plus a local workbench for screenshots, recordings, clipboard items and notes, with OCR and AI tools."
category: "AI"
tags:
  - dictation
  - ocr
  - clipboard
  - screenshots
  - coding-agents
  - voice-typing
repository: https://github.com/xingbofeng/VoxFlow
website: https://github.com/xingbofeng/VoxFlow
license: "GPL-3.0-or-later"
licenseUrl: https://github.com/xingbofeng/VoxFlow/blob/main/LICENSE
download: https://github.com/xingbofeng/VoxFlow/releases/latest
macos: "15"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/xingbofeng/VoxFlow
  - https://github.com/xingbofeng/VoxFlow/blob/main/LICENSE
  - https://github.com/xingbofeng/VoxFlow/releases/latest
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/xingbofeng/VoxFlow/main/Resources/AppIcon.iconset/icon_256x256.png
    credit: "xingbofeng"
    license: "GPL-3.0-or-later repository asset; name and icon retained by xingbofeng"
---

Hold the dictation shortcut, speak, and release to insert text right at your cursor without shifting focus or auto-submitting forms. VoxFlow pairs that voice keyboard with a local workbench that stores dictations, screenshots, screen recordings, clipboard items, and notes as searchable records.

Apple Speech handles recognition out of the box, and you can add local models or opt into cloud providers. Personal correction rules clean up technical vocabulary, while optional Task Assistant and agent workflows pass prompts or spoken instructions to registered local coding-agent sessions.

- Press `⌥Space` to open the launcher for searching local assets, quicklinks, or Ask AI.
- Press `⌘⇧V` to run OCR on a copied image and paste the text, or `⌘⇧A` to capture a screen region.
- Press `⌘⇧F`, `J`, `K`, `L`, or `P` on selected text to open actions, translate, summarize, or query AI tools.
- Grant Accessibility and Microphone access for dictation, Speech Recognition when using Apple Speech, and Screen Recording for window context, screenshots and recordings.

VoxFlow requires macOS 15 or later and a microphone. Optional Confucius4-R2T2 and FireRedASR2-AED models need a separate download and 16 GB of memory, with R2T2 requiring Apple silicon. History, assets, and API credentials stay on your Mac by default; audio and text leave only when you enable cloud ASR, LLM features, or diagnostic uploads in settings.
