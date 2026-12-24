---
name: QDuo
summary: "Shows a popup of custom actions beside selected text for translating, polishing, searching, speaking, or transforming it."
category: Productivity
tags:
  - translation
  - language-models
  - text-to-speech
  - ocr
  - shortcuts
alternativeTo:
  - popclip
repository: https://github.com/XueshiQiao/qduo
website: https://xueshi.dev/qduo/
license: GPL-3.0
licenseUrl: https://github.com/XueshiQiao/qduo/blob/main/LICENSE
download: https://github.com/XueshiQiao/qduo/releases
macos: "13"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/XueshiQiao/qduo
  - https://github.com/XueshiQiao/qduo/blob/main/LICENSE
  - https://github.com/XueshiQiao/qduo/releases
  - https://github.com/XueshiQiao/qduo/blob/main/README.en.md
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/XueshiQiao/qduo/main/Assets.xcassets/AppIcon.appiconset/icon_512x512.png
    credit: Xueshi Qiao
    license: GPL-3.0 repository asset; QDuo name and icon retained by the project
---

Highlight text in any Mac app and QDuo pops up a ring or bar of actions beside the cursor. You can run AI prompts for translation, rewriting, or explanation, and search the web or dictionary. It also previews links, reads text aloud with word highlighting, and runs local transforms like joining broken lines and formatting JSON. Press Command-Shift-S for on-device screen OCR; screenshots are not saved. Results can stay in the popup, show a diff before replacing, or copy to the clipboard if the selection changed.

Shortcuts and shell scripts work as actions; scripts ask before the first run and after each edit. A local history logs each run on your Mac. It skips common password managers, and you can turn it off. macOS built-in translation works without an API key on macOS 15 or later, and system-rendered secondary rings need macOS 26 or later. As an alternative to PopClip, QDuo is licensed under GPL-3.0 and stores settings in plain JSON.

QDuo needs Accessibility permission, runs outside the App Sandbox, and requests Screen Recording only for OCR. API keys stay in the Keychain. Text leaves your Mac only when an action calls an AI provider, a cloud voice, a website or Apple's translation servers. Ollama and Magpie run locally. Anonymous usage statistics can be turned off. The developer says they omit selected text, file paths, and personal data.
