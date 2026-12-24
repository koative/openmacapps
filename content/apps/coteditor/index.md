---
name: "CotEditor"
summary: "Edits plain-text files and scripts on the Mac, with syntax highlighting, regular-expression search and encoding tools."
category: "Writing"
tags: ["text-editor", "plain-text", "native"]
alternativeTo: ["notepad-plus-plus", "notepad"]
repository: "https://github.com/coteditor/CotEditor"
website: "https://coteditor.com"
license: "Apache-2.0"
licenseUrl: "https://github.com/coteditor/CotEditor/blob/main/LICENSE"
download: "https://github.com/coteditor/CotEditor/releases"
macos: "26"
arch: both
notarized: true
freeDownload: true
homebrew: "coteditor"
featured: false
added: "2026-10-17"
verified: "2026-11-08"
sources: ["https://github.com/coteditor/CotEditor", "https://github.com/coteditor/CotEditor/blob/main/LICENSE", "https://raw.githubusercontent.com/coteditor/CotEditor/main/README.md", "https://coteditor.com", "https://coteditor.com/archives", "https://github.com/coteditor/CotEditor/releases", "https://github.com/coteditor/CotEditor/releases/tag/7.1.3", "https://apps.apple.com/app/coteditor/id1024640650", "https://notepad-plus-plus.org/"]
icon: "./assets/icon.png"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "CotEditor editing an SVG file with syntax highlighting and the Find and Replace window open."
    source: "https://github.com/coteditor/CotEditor/blob/7c1a05f5c2a5b49af8413fda41501697d1cc7720/screenshot%402x.png"
    credit: "CotEditor contributors"
assets: [{"path": "./assets/icon.png", "source": "https://coteditor.com/img/appicon/512@2x.png", "credit": "CotEditor Project", "license": "CC BY-NC-ND 4.0 (CotEditor image resources; unmodified, resized only); used only to identify the app in a non-commercial directory"}, {"path": "./assets/screenshot.webp", "source": "https://github.com/coteditor/CotEditor/blob/7c1a05f5c2a5b49af8413fda41501697d1cc7720/screenshot%402x.png", "credit": "CotEditor contributors", "license": "Apache-2.0 (repository license); upstream README screenshot, trademarks retained"}]
---

CotEditor opens any plain-text file, from a quick note to a config file or a Python script, in an ordinary Mac document window. It starts fast enough for a one-line fix.

- Syntax highlighting for more than 60 languages, such as HTML, PHP, Python, Ruby and Markdown, plus definitions you write yourself.
- Find and replace with regular expressions, using the ICU engine.
- An outline menu that jumps to sections the syntax marks out.
- A split editor that shows different parts of one document side by side.
- A character inspector that shows the Unicode data of a selected character.
- Scripts in Python, Ruby, Perl, PHP, shell, AppleScript or JavaScript that act as your own macros.

Encodings get particular care. CotEditor detects a file's encoding and can list the characters that would be lost when you convert to another one. For Chinese, Japanese and Korean text it offers vertical layout. Documents are backed up automatically while you type, and every setting, syntax definitions and themes included, sits in a normal settings window.

Notepad++ fills a similar role for quick text and code edits, but it runs only on Windows. CotEditor is written for macOS alone and keeps its options few on purpose.

CotEditor supports the two latest major versions of macOS, so 7.1.3 needs macOS 26. Older versions for earlier systems are in the archives on coteditor.com. The GitHub DMG holds a Universal app, Developer ID-signed and notarized. The same app is also free on the Mac App Store.
