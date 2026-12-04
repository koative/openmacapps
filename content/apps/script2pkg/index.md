---
name: "Script2Pkg"
summary: "Turns shell scripts into payload-free macOS installer packages, and signs, notarizes and checks packages, from SAP."
category: "Developer tools"
tags:
  - installers
  - code-signing
  - scripting
  - developer-utilities
repository: "https://github.com/SAP/script-to-package-tool-for-macos"
website: "https://github.com/SAP/script-to-package-tool-for-macos/wiki"
license: "Apache-2.0"
licenseUrl: "https://github.com/SAP/script-to-package-tool-for-macos/blob/main/LICENSE"
download: "https://github.com/SAP/script-to-package-tool-for-macos/releases/latest"
macos: "13"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/SAP/script-to-package-tool-for-macos"
  - "https://github.com/SAP/script-to-package-tool-for-macos/blob/main/LICENSE"
  - "https://github.com/SAP/script-to-package-tool-for-macos/releases/tag/1.1.6"
  - "https://github.com/SAP/script-to-package-tool-for-macos/wiki/Using-Script2Pkg"
assets:
  - path: ./assets/icon.png
    source: https://github.com/SAP/script-to-package-tool-for-macos/blob/main/source/Script2Pkg/Assets.xcassets/AppIcon.appiconset/AppIcon-1024.png
    credit: SAP SE or an SAP affiliate company
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Script2Pkg wraps a shell script in an installer package that installs no files and only runs the script when someone opens it or a management tool deploys it. Click Select scripts, choose one or more, and press Build; each package lands next to its script with the same name.

For more control, select a folder instead. A script named `preinstall` or `postinstall` in it runs at that stage, and any other files in the folder, such as a helper binary, travel with it. A preinstall script that exits with an error cancels the installation.

Settings cover the rest of the packaging:

- an identifier prefix, either followed by a UUID or used as the fixed identifier;
- a default version, or one read from the script's file name, as in `example_3.0.0.sh`;
- optional install receipts, and distribution packages instead of component packages;
- where packages are saved, and whether a new one renames or replaces an old one.

With a Developer ID set up, Script2Pkg also signs and notarizes the packages it builds. The File menu signs or notarizes a package made elsewhere and reports whether a package is unsigned, expired, signed or notarized.

SAP publishes the app as is, without support. It needs macOS 13 or later, the 1.1.6 installer is notarized, and the app inside runs natively on Apple silicon and Intel.
