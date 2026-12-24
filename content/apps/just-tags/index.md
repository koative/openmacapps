---
name: JustTags
summary: "Decodes, filters, edits, and compares BER-TLV EMV tags from hex or base64 strings on Mac."
category: Developer tools
tags:
  - inspection
  - developer-utilities
  - finance
repository: https://github.com/kaphacius/just-tags
website: https://github.com/kaphacius/just-tags
license: GPL-3.0
licenseUrl: https://github.com/kaphacius/just-tags/blob/main/LICENSE
download: https://github.com/kaphacius/just-tags/releases
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/kaphacius/just-tags
  - https://github.com/kaphacius/just-tags/blob/main/LICENSE
  - https://github.com/kaphacius/just-tags/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/kaphacius/just-tags/main/JustTags/Resources/Assets.xcassets/AppIcon.appiconset/icon_1024.png
    credit: kaphacius and JustTags contributors
    license: GPL-3.0 repository asset; project name and icon retained by the project
---

Paste a hex or base64 string of BER-TLV EMV card payment data into JustTags to break it into a readable list of tags. You can inspect each tag's name, description, source, format, and kernel, with byte values separated by spaces. You can filter the list by tag, name, or description, rename window tabs, and copy selected tags out as hex.

Releases ship as a zip archive on GitHub, while the repository instructions show cloning the project, opening it in Xcode, and building it with Command + R. The app is licensed under GPL-3.0.

You can edit tag values directly by toggling bits, picking known mappings, or entering ASCII text, with modified tags highlighted. You can also add new tags, insert subtags inside constructed tags, and diff two tag lists. A Library decoder handles single tags without a full TLV string. Pasting AID or Kernel Identifier tags activates the matching kernel automatically.

Right-click any tag to open it in a separate window, and all open windows restore on the next launch. From the terminal, pass data with the `justtags://main/` URL scheme or a small shell function.
