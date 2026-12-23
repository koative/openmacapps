---
name: "Totum Commander"
summary: "Manages files in two panels with Total Commander's function keys, archives opened as folders, network drives and a viewer."
category: "Utilities"
tags:
  - file-manager
  - finder
  - files
  - keyboard
alternativeTo:
  - total-commander
  - finder
repository: "https://github.com/Toys-D/TotumCommander"
website: "https://github.com/Toys-D/TotumCommander"
license: "GPL-3.0"
licenseUrl: "https://github.com/Toys-D/TotumCommander/blob/TotumCommander/LICENSE"
download: "https://github.com/Toys-D/TotumCommander/releases/latest"
macos: "15"
arch: apple-silicon
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/Toys-D/TotumCommander"
  - "https://github.com/Toys-D/TotumCommander/blob/TotumCommander/LICENSE"
  - "https://github.com/Toys-D/TotumCommander/releases/tag/v1.24"
assets:
  - path: ./assets/icon.png
    source: https://github.com/Toys-D/TotumCommander/blob/TotumCommander/design/icon/AppIcon.icns
    credit: Totum Commander contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Totum Commander puts two file panels side by side and drives them with the keys Total Commander users already know. F3 views a file, F4 edits it, F5 copies, F6 moves, F7 makes a folder and F8 deletes, while Tab jumps to the other panel. Key sets for Midnight Commander or your own layout are built in too.

Copies and moves go through an operation queue, and Command-Z undoes file operations. Batch rename, marking by mask and a quick filter work as in the Windows original.

- Archives open as folders: zip, 7z, tar with every common compression, ISO, and RAR for reading. Password zips use AES-256.
- Disk images mount from the panel, and encrypted vaults open with Touch ID.
- SMB, AFP, FTP, SFTP and WebDAV, plus Google Drive, Dropbox, OneDrive and S3 through the bundled rclone.
- A viewer for text, Markdown, PDF, DjVu, images, audio, video, PostScript and DXF drawings.
- A code editor, a terminal in the panel, a duplicate finder, Git marks and NTFS read and write.

Total Commander itself runs only on Windows, while Totum Commander is a separate Mac app with a C++20 core under SwiftUI and AppKit. The interface and built-in help are in English and Russian.

It needs macOS 15 or later on Apple silicon. Version 1.24 is ad-hoc signed and not notarized, so the first launch needs right-click Open or Open Anyway in Privacy and Security.
