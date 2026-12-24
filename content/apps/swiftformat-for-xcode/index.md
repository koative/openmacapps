---
name: "SwiftFormat for Xcode"
summary: "An Xcode source editor extension that reformats Swift code using SwiftFormat's configurable rules."
category: "Developer tools"
tags: ["xcode", "formatters", "extensions", "development"]
repository: "https://github.com/nicklockwood/SwiftFormat"
website: "https://github.com/nicklockwood/SwiftFormat"
license: "MIT"
licenseUrl: "https://github.com/nicklockwood/SwiftFormat/blob/main/LICENSE.md"
download: "https://github.com/nicklockwood/SwiftFormat/releases"
homebrew: "swiftformat-for-xcode"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
sources: ["https://github.com/nicklockwood/SwiftFormat", "https://github.com/nicklockwood/SwiftFormat/blob/main/LICENSE.md", "https://github.com/nicklockwood/SwiftFormat/releases", "https://github.com/nicklockwood/SwiftFormat/blob/main/README.md", "https://github.com/nicklockwood/SwiftFormat/blob/0.64.8/EditorExtension/Extension/LintFileCommand.swift"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/nicklockwood/SwiftFormat/blob/main/EditorExtension/Application/Assets.xcassets/AppIcon.appiconset/icon_256x256.png", "credit": "Nick Lockwood and SwiftFormat contributors", "license": "MIT; upstream project asset, trademarks retained"}]
---

SwiftFormat for Xcode rewrites the Swift you have open so it follows one consistent style. Pick SwiftFormat from Xcode's Editor menu and format either the selection or the whole file. A third command lints the file and reports what would change without editing it.

The formatter does more than move white space. It can add or remove explicit `self`, drop redundant parentheses and tidy many other idioms, drawing on more than 150 rules.

Setup takes a moment: open the app once, then restart Xcode. You choose rules and options in the app, and indentation and tab width come from Xcode's own settings. Those choices are global, with no per-project override. To switch styles, import another configuration from the File menu. An imported `.swiftformat` file is not watched, so import it again after you edit it.

Check the diff on code that matters. The project lists cases where a rule can change behavior, such as `enumNamespaces` turning a class with only static members into an enum. A `// swiftformat:disable:next` comment skips a rule for one declaration.

The SwiftFormat command-line tool and build-phase setup come from the same repository and suit automated checks. SwiftLint mainly reports style problems, while SwiftFormat is designed to fix them, and the two can run together. If the menu vanishes from Xcode, which is a known issue, try moving or renaming Xcode and then changing it back.
