---
name: "TagStudio"
summary: "Organizes photos and other files with rich tags, fields and boolean search, layered over your existing folders."
category: "Productivity"
tags:
  - files
  - organization
  - tagging
  - photo-library
  - cross-platform
alternativeTo:
  - adobe-bridge
repository: https://github.com/TagStudioDev/TagStudio
website: https://docs.tagstud.io/
license: "GPL-3.0-only"
licenseUrl: https://github.com/TagStudioDev/TagStudio/blob/main/LICENSE
download: https://github.com/TagStudioDev/TagStudio/releases
arch: both
freeDownload: true
featured: false
added: '2026-10-29'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/TagStudioDev/TagStudio
  - https://github.com/TagStudioDev/TagStudio/blob/main/LICENSE
  - https://github.com/TagStudioDev/TagStudio/blob/main/REUSE.toml
  - https://github.com/TagStudioDev/TagStudio/releases
  - https://docs.tagstud.io/install/
  - https://github.com/TagStudioDev/TagStudio/blob/main/README.md
  - https://github.com/TagStudioDev/TagStudio/blob/v9.6.4/docs/install.md
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/TagStudioDev/TagStudio/main/src/tagstudio/resources/icon.icns
    credit: "TagStudio contributors"
    license: "GPL-3.0-only (per REUSE.toml); upstream app icon, trademarks retained"
---

TagStudio lets you label the files in a folder and find them again by those labels. Open the folder as a library, select some files and press Command-T to add or create a tag. Nothing is moved or copied.

Tags can carry aliases, colors and parent tags, so searching a parent also finds its children. Text and date fields hold details such as a title or author. Searches combine tags, paths and file types with AND, OR, NOT and parentheses, and can list everything still untagged.

The preview panel handles images including RAW, video, audio, text, PSD, Blender and Krita files, among others. Video and audio thumbnails and playback need FFmpeg installed separately, and ripgrep is recommended for faster folder scanning.

Library data sits in a SQLite database in a hidden `.TagStudio` folder at the top of the library. Tags are not written into your files, so other programs, Adobe Bridge included, will not see them. Files renamed or moved outside the app are mostly relinked at the next sync.

The project still calls its releases alpha, and there is no built-in cloud sync. Get it from GitHub releases, in separate builds for Apple silicon and Intel; other package sources are unofficial. macOS may block the first launch because Apple cannot check the app. Allow it with Open Anyway under Privacy & Security in System Settings.
