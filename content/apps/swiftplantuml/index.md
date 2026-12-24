---
name: "SwiftPlantUML"
summary: "Generates PlantUML class diagrams from Swift code in Xcode or from Finder, with a companion app for options."
category: "Developer tools"
tags:
  - xcode
  - diagrams
  - uml
repository: "https://github.com/MarcoEidinger/SwiftPlantUML-Xcode-Extension"
website: "https://github.com/MarcoEidinger/SwiftPlantUML-Xcode-Extension"
license: "MIT"
licenseUrl: "https://github.com/MarcoEidinger/SwiftPlantUML-Xcode-Extension/blob/main/LICENSE"
download: "https://github.com/MarcoEidinger/SwiftPlantUML-Xcode-Extension/releases/latest"
homebrew: "swiftplantumlapp"
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
maintenance: unmaintained
maintenanceNote: "No commit since January 2024 (checked 2026-11-06)."
icon: "./assets/icon.png"
sources:
  - "https://github.com/MarcoEidinger/SwiftPlantUML-Xcode-Extension"
  - "https://github.com/MarcoEidinger/SwiftPlantUML-Xcode-Extension/blob/main/LICENSE"
  - "https://github.com/MarcoEidinger/SwiftPlantUML-Xcode-Extension/releases"
assets:
  - path: "./assets/icon.png"
    source: "https://raw.githubusercontent.com/MarcoEidinger/SwiftPlantUML-Xcode-Extension/main/SwiftPlantUMLApp/Assets.xcassets/AppIcon.appiconset/1024.png"
    credit: "Marco Eidinger"
    license: "MIT; upstream app icon, trademarks retained"
---

Highlight a Swift snippet in Xcode or pick Swift files in Finder to generate a PlantUML class diagram. SwiftPlantUML bundles a companion macOS app for diagram settings alongside two system extensions.

- Diagram the current Swift file or the selected code with the Xcode Source Editor Extension.
- Open a class diagram for one or more Swift files through the Finder extension.
- Configure diagram visualization options inside the companion app.
- Parse Swift package access modifiers introduced in Swift 5.9.

For large diagrams covering files across folders, the developer recommends the separate SwiftPlantUML command-line tool. After installing with `brew install swiftplantumlapp`, launch the app and enable both extensions in System Preferences under Extensions. The Xcode extension runs the app sandboxed and uses an XPC service for SourceKitten, and may take about 30 seconds to start on first launch. If the prompt does not appear within 60 seconds, check Console for an XPC crash report. If it mentions sourcekitd, run `sudo xcode-select -s` with your Xcode Developer path. The latest release is from January 2024.
