---
name: "Quickwords"
summary: "Text replacement app for macOS that expands short triggers into words, phrases and paragraphs. Abandoned by its authors."
category: "Productivity"
tags:
  - snippets
  - automation
  - keyboard
alternativeTo:
  - textexpander
repository: "https://github.com/quickwords/quickwords"
website: "https://quickwords.co"
license: "MIT"
licenseUrl: "https://github.com/quickwords/quickwords/blob/master/LICENSE.md"
download: "https://github.com/quickwords/quickwords/releases/latest"
freeDownload: true
maintenance: unmaintained
maintenanceNote: "The authors have abandoned the project; no commit since October 2022 (checked 2026-11-06)."
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/quickwords/quickwords"
  - "https://github.com/quickwords/quickwords/blob/master/LICENSE.md"
  - "https://github.com/quickwords/quickwords/releases/download/v0.1.2/Quickwords-Mac.dmg"
  - "https://quickwords.co"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/quickwords/quickwords/master/assets/icon.icns"
    credit: "Dariusz Czajkowski and Grzegorz Tłuszcz"
    license: "MIT; app icon, trademarks retained"
---

Type a short trigger in any app, and Quickwords swaps it for a saved word, phrase, or paragraph. A checkbox lets you mark any snippet inactive. Unlike TextExpander, Quickwords is open source under the MIT license.

The authors have abandoned the project and advise against using it because it has gone a long time without security updates. Its last release dates from January 2019. For active replacements, the README points to Raycast or Espanso.

Replacements require Accessibility access in System Preferences. The FAQ notes that Mojave and Catalina may require a restart before that permission takes effect. If the app stops working after long idle periods on Mojave or Catalina, go to the login screen with Ctrl+Cmd+Q and log back in.

Quickwords monitors all global keyboard events, so it can see everything you type. The developer says it saves no typed data and keeps only the last 20 keystrokes in memory.
