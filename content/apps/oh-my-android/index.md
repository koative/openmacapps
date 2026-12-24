---
name: "Oh My Android"
summary: "Controls the Android Emulator and real phones for dark mode, font scale, RTL, TalkBack, and Layout Inspector."
category: "Developer tools"
tags: ["android", "emulator", "adb", "accessibility", "mcp"]
repository: "https://github.com/ateymoori/oh-my-android"
website: "https://royan.se/work/oh-my-android/"
license: "MIT"
licenseUrl: "https://github.com/ateymoori/oh-my-android/blob/main/LICENSE"
download: "https://github.com/ateymoori/oh-my-android/releases"
arch: apple-silicon
macos: "26"
notarized: true
freeDownload: true
featured: false
added: "2026-11-05"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources: ["https://github.com/ateymoori/oh-my-android", "https://github.com/ateymoori/oh-my-android/blob/main/LICENSE", "https://github.com/ateymoori/oh-my-android/releases"]
assets: [{"path": "./assets/icon.png", "source": "https://raw.githubusercontent.com/ateymoori/oh-my-android/main/Sources/App/Assets.xcassets/AppIcon.appiconset/icon_256.png", "credit": "Royan AB", "license": "MIT repository asset; trademarks retained"}]
---

Flip dark mode, font scale, right-to-left locales, TalkBack, and animations on an Android device without typing adb commands. Oh My Android docks next to the emulator and reflects each setting's live state. You can also clear data, drag in APKs to install, open deep links, and reset permissions for the foreground app.

Real phones work over USB or Wi-Fi adb, but GPS mocking, battery controls, incoming calls, SMS, snapshots, network throttling, and screen recording require an emulator. The app runs only on Apple silicon Macs with macOS 26 Tahoe or later. It does not bundle an emulator or SDK, so you need an existing Android SDK. The build is notarized, so macOS opens it normally.

The Layout Inspector freezes Jetpack Compose or Views screens so you can measure sizes and gaps in dp and place a Figma PNG on top. Press Shift-Command-A to run a TalkBack-order audit that flags missing labels and touch targets under 48 dp. For debuggable builds, a read-only Data Inspector shows SharedPreferences and SQLite tables, deleting temporary copies when you reload or quit.

A bundled stdio MCP server works with agents like Claude Code, Codex, Cursor, or VS Code, gated by Off, Read only, or Full control. The developer says there are no analytics, telemetry, or accounts. The app checks GitHub Releases once a day for updates, which you can disable. Anything an AI agent reads goes to its provider.
