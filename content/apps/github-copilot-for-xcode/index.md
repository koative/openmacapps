---
name: "GitHub Copilot for Xcode"
summary: "GitHub's AI assistant inside Xcode, with inline code completions, chat, an agent mode and code review."
category: "AI"
tags:
  - xcode
  - coding-agents
  - language-models
repository: https://github.com/github/CopilotForXcode
website: https://github.com/github/CopilotForXcode
license: "MIT"
licenseUrl: https://github.com/github/CopilotForXcode/blob/main/LICENSE.txt
download: https://github.com/github/CopilotForXcode/releases/latest
macos: "13"
homebrew: "github-copilot-for-xcode"
freeDownload: true
featured: false
added: '2026-11-02'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/github/CopilotForXcode
  - https://github.com/github/CopilotForXcode/blob/main/LICENSE.txt
  - https://github.com/github/CopilotForXcode/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/github/CopilotForXcode/main/Copilot%20for%20Xcode/Assets.xcassets/AppIcon.appiconset/CopilotforXcode-Icon@256w_1x.png
    credit: "GitHub, Inc."
    license: "MIT code license; GitHub and Copilot names and logos are trademarks of GitHub, Inc. and are not covered by the code license"
---

Press Tab in Xcode to accept the first line of an AI code suggestion, or Option + Tab for the full block. GitHub Copilot for Xcode puts completion, chat, and agent workflows inside Apple's IDE for Swift and Objective-C work.

- Code completion triggers as you type or from a natural language comment, and holding Option previews the full suggestion.
- Chat opens from the Xcode Editor menu or the companion app menu for task-specific coding help.
- Agent Mode edits project files, creates files and directories, searches your codebase, runs terminal commands, and calls configured MCP tools.
- Additional features include Code Review, Next Edit Suggestions, MCP Registry, and Copilot Vision.

You need macOS 13 or later, Xcode 14 or later, and a GitHub account. First launch usually adds a background item automatically and requests Accessibility permission, while you must enable the Xcode Source Editor Extension manually. Signing in opens a browser window. It copies an authorization code to your clipboard. Turn off Xcode's Predictive code completion in Text Editing preferences to avoid conflicting suggestions.

Use version 0.50.0 or later to stay compatible with upcoming usage-based billing updates in the usage panel and model picker, and install via Homebrew or the DMG. Update inside the app or from a new DMG. Restart Xcode after each update.
