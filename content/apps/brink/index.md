---
name: "Brink"
summary: "Edge pill near the notch that unfolds into pinned Notion pages and tasks on hover, with quick capture."
category: "Productivity"
tags:
  - notch
  - notes
  - menu-bar
repository: "https://github.com/StepanBlaha/Brink"
website: "https://brinknotch.site"
license: "MIT"
licenseUrl: "https://github.com/StepanBlaha/Brink/blob/main/LICENSE"
download: "https://github.com/StepanBlaha/Brink/releases/latest"
macos: "14"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/StepanBlaha/Brink"
  - "https://github.com/StepanBlaha/Brink/blob/main/LICENSE"
  - "https://github.com/StepanBlaha/Brink/releases"
  - "https://brinknotch.site"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/StepanBlaha/Brink/main/Resources/Assets.xcassets/AppIcon.appiconset/icon_512x512@2x.png"
    credit: "Stepan Blaha"
    license: "MIT; upstream app icon, trademarks retained"
---

Move your pointer to a pill beside the notch or on a screen edge to unfold pinned Notion pages and tasks.

Brink requires macOS 14 or later and a Notion account. You connect it with an internal Notion integration token and share each page with that integration manually. The Mac build is not notarized yet, so the first launch needs a right-click and Open to get past Gatekeeper.

Clicking a pin opens a block editor where typed Markdown turns into headings, lists, checklists, toggles, quotes, callouts, and code blocks, with pasted images and drag-to-reorder. You can pin Notion databases with saved filters, snooze tasks, set due dates, and tick items from hover previews, a menu bar list, or a desktop widget. On macOS, Brink also pins Apple Notes folders and notes alongside Notion items.

Press ⌥⇧Space for quick capture with date parsing in English and Czech, ⌥⌘V to append the clipboard, or use the Share menu. Your integration token stays in the macOS Keychain, and cached pages remain on the Mac. The developer says there is no analytics or tracking, and nothing is sent anywhere except the Notion API.
