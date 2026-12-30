---
name: AirEdit
summary: A text editor that puts matching lines from many files in one tab and compares CSV files by ID.
category: Developer tools
tags:
  - text-editor
  - csv
  - diff
  - search
  - logs
repository: https://github.com/Astricx-Technologies/AirEdit
website: https://astricx.com/airedit/
license: MIT
licenseUrl: https://github.com/Astricx-Technologies/AirEdit/blob/main/LICENSE
download: https://github.com/Astricx-Technologies/AirEdit/releases/latest
freeDownload: true
macos: '11'
arch: apple-silicon
notarized: false
alternativeTo:
  - notepad-plus-plus
featured: false
added: '2026-12-28'
verified: '2026-12-30'
sources:
  - https://github.com/Astricx-Technologies/AirEdit
  - https://github.com/Astricx-Technologies/AirEdit/blob/05275775a9e97c4cc6934285ea79a20a6ddee6cd/README.md
  - https://github.com/Astricx-Technologies/AirEdit/blob/05275775a9e97c4cc6934285ea79a20a6ddee6cd/docs/guide.md
  - https://github.com/Astricx-Technologies/AirEdit/blob/05275775a9e97c4cc6934285ea79a20a6ddee6cd/SECURITY.md
  - https://github.com/Astricx-Technologies/AirEdit/blob/main/LICENSE
  - https://github.com/Astricx-Technologies/AirEdit/releases/tag/v1.0.6
  - https://astricx.com/airedit/
  - https://github.com/koative/openmacapps/issues/201
assets:
  - path: ./assets/compare.webp
    source: https://github.com/Astricx-Technologies/AirEdit/blob/05275775a9e97c4cc6934285ea79a20a6ddee6cd/docs/images/compare-white.png
    credit: Astricx Technologies
    license: MIT
  - path: ./assets/workspace.webp
    source: https://github.com/Astricx-Technologies/AirEdit/blob/05275775a9e97c4cc6934285ea79a20a6ddee6cd/docs/images/workspace-white.png
    credit: Astricx Technologies
    license: MIT
  - path: ./assets/icon.png
    source: https://github.com/Astricx-Technologies/AirEdit/blob/05275775a9e97c4cc6934285ea79a20a6ddee6cd/assets/app-icon/airedit-256.png
    credit: Astricx Technologies
    license: MIT; upstream app icon, trademarks retained
screenshots:
  - src: ./assets/compare.webp
    alt: AirEdit comparing two price lists side by side, with one changed row marked in both.
    source: https://github.com/Astricx-Technologies/AirEdit/blob/05275775a9e97c4cc6934285ea79a20a6ddee6cd/docs/images/compare-white.png
    credit: Astricx Technologies
  - src: ./assets/workspace.webp
    alt: AirEdit with a folder of sample files on the left and a Java file open in the editor.
    source: https://github.com/Astricx-Technologies/AirEdit/blob/05275775a9e97c4cc6934285ea79a20a6ddee6cd/docs/images/workspace-white.png
    credit: Astricx Technologies
icon: ./assets/icon.png
---

Search a folder, choose Edit Results, and the matching lines from every file open together in one tab. Change them there like ordinary text. When you save, AirEdit shows each replacement, and only the ones you pick are written to disk.

It also compares two exports whose rows are in a different order. Pick a column such as an ID, and rows in CSV, TSV or JSON are matched by that value, so only real changes stand out. CSV files can be edited as a table, and a growing log can be followed and filtered as it is written.

Notepad++ has a long list of plugins but only runs on Windows. AirEdit is a Mac app with a Notepad++ shortcut profile, and it can use a language server you have installed for completions. It is far newer, with a first release in December 2026.

Unsaved drafts, scratchpads and earlier versions of files are kept on your Mac as readable text. For something sensitive, open a private tab, which skips recovery and search. AirEdit works offline without an account. Its only regular connection is a daily update check that you can turn off, and updates are installed by hand.

The Mac download is for Apple silicon. It is ad-hoc signed and not notarized, so macOS may warn you the first time you open it. It is built for macOS 11 or later, though the developers haven't tested it on macOS 11 itself.
