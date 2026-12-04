---
name: "Silica"
summary: "Edits code in project folders with a file tree, Git panel, split panes, a built-in terminal and previews."
category: "Developer tools"
tags:
  - code-editor
  - text-editor
  - git
  - markdown
alternativeTo: ["sublime-text"]
repository: "https://github.com/dqhieu/Silica"
website: "https://github.com/dqhieu/Silica"
license: "MIT"
licenseUrl: "https://github.com/dqhieu/Silica/blob/main/LICENSE"
download: "https://github.com/dqhieu/Silica/releases/latest"
macos: "15"
arch: both
notarized: true
freeDownload: true
homebrew: "dqhieu/tap/silica"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/dqhieu/Silica"
  - "https://github.com/dqhieu/Silica/blob/main/LICENSE"
  - "https://github.com/dqhieu/Silica/releases/tag/v0.9.1"
  - "https://github.com/dqhieu/homebrew-tap/blob/main/Casks/silica.rb"
  - "https://www.sublimetext.com/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/dqhieu/Silica/releases/download/v0.9.1/Silica-0.9.1.dmg
    credit: Dinh Quang Hieu
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Silica opens a folder as a project and edits its files. The window shows a file tree on the left, with files your `.gitignore` excludes dimmed, and tabs for the files you open. Press Command-P to jump to a file by a fuzzy name, or search the text of the whole project.

- Syntax highlighting covers 27 languages, with nine colour themes in light and dark variants.
- The Source Control panel shows changed files, stages whole files or single changes, commits, and fetches, pulls and pushes. Line Blame names who last changed the current line.
- Split the editor right or down as often as you like, and drag tabs between panes.
- Control-backtick opens a terminal under the editor in the project folder, built on libghostty.
- Markdown, HTML and CSV files get a preview, and images, PDFs and videos open in their own tabs.

Sublime Text is a closed-source editor with a large package ecosystem and a command palette. Silica has no plugins. Instead, Git and a terminal come built into a SwiftUI and AppKit app. Run `silica .` in a shell, and the current folder opens as a project.

Version 0.9.1 needs macOS 15 or later and runs natively on Apple silicon and Intel. The glass look needs macOS 26; earlier versions draw plain bordered panels. The download is notarized, and Silica checks for updates once a day unless you turn that off in Settings.
