---
name: "Crunch"
summary: "A drag-and-drop PNG optimizer that combines pngquant and zopflipng to shrink image files."
category: "Design"
tags:
  - images
  - compression
  - optimization
  - drag-and-drop
repository: https://github.com/chrissimpkins/Crunch
website: https://github.com/chrissimpkins/Crunch
license: "MIT AND GPL-3.0 AND Apache-2.0"
licenseUrl: https://github.com/chrissimpkins/Crunch/blob/master/LICENSE.md
download: https://github.com/chrissimpkins/Crunch/releases/latest
maintenance: "unmaintained"
maintenanceNote: "No release or change to the code since June 2022."
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/chrissimpkins/Crunch
  - https://github.com/chrissimpkins/Crunch/blob/master/LICENSE.md
  - https://github.com/chrissimpkins/Crunch/releases
  - https://github.com/chrissimpkins/Crunch/blob/master/docs/MACOSGUI.md
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/chrissimpkins/Crunch/master/img/CrunchIcon.icns
    credit: "Christopher Simpkins; adapted from the \"Audacity Icon\" by Evin (xillra)"
    license: "CC BY 3.0 per the Crunch LICENSE.md application icon notice"
---

Drop one or more PNG files onto Crunch's window to shrink them with lossy optimization. It reduces bit depth, color type, and color palettes with pngquant, then re-encodes with zopfli compression through a modified fork of zopflipng. The same pipeline also comes as a `crunch` command-line tool and a Finder right-click service under `Services > Crunch Image(s)`.

The optimization trades speed for smaller files, so large batches can take a while. Because the reduction is lossy, some images show visible quality loss, so check the results visually before using them in production. The last release came out in June 2022.

You can install the GUI with Homebrew, and the command-line tool and Finder service can be installed with `make` or manually. Crunch is licensed under MIT, while bundled pngquant keeps GPL-3.0 and zopflipng keeps Apache-2.0. The release includes a checksum file and a link to a VirusTotal scan of the disk image.
