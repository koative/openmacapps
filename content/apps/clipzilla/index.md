---
name: "ClipZilla"
summary: "Marks up a screenshot on the clipboard with boxes, arrows, freehand and text, then copies the result back."
category: "Design"
tags:
  - screenshots
  - annotation
  - clipboard
  - native
repository: "https://github.com/happyjake/ClipZilla"
website: "https://github.com/happyjake/ClipZilla"
license: "MIT"
licenseUrl: "https://github.com/happyjake/ClipZilla/blob/main/LICENSE"
download: "https://github.com/happyjake/ClipZilla/releases"
macos: "13"
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/happyjake/ClipZilla"
  - "https://github.com/happyjake/ClipZilla/blob/main/LICENSE"
  - "https://github.com/happyjake/ClipZilla/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/happyjake/ClipZilla/main/ClipZilla/Resources/Assets.xcassets/AppIcon.appiconset/icon_512x512%402x.png"
    credit: "happyjake"
    license: "MIT; upstream app icon, trademarks retained"
---

Copy a screenshot to your clipboard, open ClipZilla, and mark it up before putting the edited image back on the clipboard. The editor provides four tools: rectangles, arrows, freehand drawing, and text. When you finish, click Done or press Enter to copy the result back.

ClipZilla requires macOS 13.0 or later. It works around the clipboard instead of opening image files directly, so take a screenshot to the clipboard first, for instance with Command-Shift-4 and Control. Pressing Enter saves and quits, and pressing Esc quits without saving. macOS blocks the first launch because the app is not notarized; you can allow it in System Settings.

Automation tools or launchers can open the editor with the `clipzilla://annotate` URL scheme. Inside the editor, Command-Z undoes, Command-Shift-Z redoes, and Delete removes the selected annotation. Text boxes cap their width, accept Command-V pasting, and close when you switch tools. Clicking elsewhere on the canvas returns to the select tool.
