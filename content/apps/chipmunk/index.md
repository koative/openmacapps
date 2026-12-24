---
name: 'Chipmunk'
summary: "A desktop log viewer built for very large files, live streams, filtering and automotive DLT and SOME/IP traces."
category: 'Developer tools'
tags:
  - debugging
  - analysis
  - serial
  - cross-platform
repository: https://github.com/esrlabs/chipmunk
website: https://esrlabs.github.io/chipmunk/
license: 'Apache-2.0'
licenseUrl: https://github.com/esrlabs/chipmunk/blob/master/LICENSE.txt
download: https://github.com/esrlabs/chipmunk/releases
arch: both
freeDownload: true
homebrew: "chipmunk"
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/esrlabs/chipmunk
  - https://github.com/esrlabs/chipmunk/blob/master/LICENSE.txt
  - https://github.com/esrlabs/chipmunk/releases
  - https://esrlabs.github.io/chipmunk/
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/esrlabs/chipmunk/master/crates/app/data/mac/chipmunk.icns
    credit: 'ESR Labs AG and chipmunk contributors'
    license: 'Apache-2.0 repository asset; chipmunk name and logo retained by ESR Labs'
---

Point Chipmunk at a huge log file. It opens without copying the whole file, limited only by your disk space. Built in Rust, it also streams logs live from TCP, UDP, serial ports, or a running command's output, letting you assign a parser to each source.

You can group searches into color-coded filter sets, pin presets across sessions, and export a preset for the companion CLI's `--preset` flag. Results update live as new data arrives. Regular expressions extract values into real-time charts. The app detects UTF-16 files automatically, converts other non-UTF-8 text to valid UTF-8, supports recursive folder selection, and binds `Cmd+A` to select all rows in the active table.

For automotive and network debugging, Chipmunk reads standalone DLT files, SOME/IP packets, and DLT inside pcap or pcapng captures. Embedded DLT attachments such as images, video, audio, and text open in-app or export to disk.

On macOS, note the release split. Version 4.4.0 has no signed macOS package because of notarization issues, though you can build it from source. If you need a signed, notarized download, stay on version 4.3.0 until signing returns.
