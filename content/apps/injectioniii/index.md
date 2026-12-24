---
name: "InjectionIII"
summary: "Reloads edited Swift files into a running simulator app without a full rebuild or relaunch."
category: "Developer tools"
tags:
  - xcode
  - ios
  - development
repository: "https://github.com/johnno1962/InjectionIII"
website: "https://github.com/johnno1962/InjectionIII"
license: "MIT"
licenseUrl: "https://github.com/johnno1962/InjectionIII/blob/main/LICENSE"
download: "https://github.com/johnno1962/InjectionIII/releases"
freeDownload: true
featured: false
added: '2026-10-17'
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - "https://github.com/johnno1962/InjectionIII"
  - "https://github.com/johnno1962/InjectionIII/blob/main/LICENSE"
  - "https://github.com/johnno1962/InjectionIII/releases"
  - "https://apps.apple.com/app/injectioniii/id1380446739"
assets:
  - path: ./assets/icon.png
    source: "https://raw.githubusercontent.com/johnno1962/InjectionIII/main/InjectionIII/App.icns"
    credit: "John Holdsworth"
    license: "MIT repository asset; app name and icon retained by John Holdsworth"
---

Save a Swift file during a debug session and InjectionIII recompiles that single file into a dynamic library, swapping the updated code straight into your running app. It updates functions and methods on classes, structs, and enums without a full rebuild or relaunch.

- Needs Debug-only project setup: load the matching injection bundle at startup and add `-Xlinker` and `-interposable` to Other Linker Flags to avoid TestFlight issues.
- Requires `EMIT_FRONTEND_COMMAND_LINES` set to `YES` in Debug build settings for Xcode 16.3 or later so InjectionIII can read the compiler invocation from build logs.
- Supports SwiftUI redraws via `@ObserveInjection` and `.enableInjection()` from HotSwiftUI or Inject, and UIKit refreshes through `@objc func injected()`.
- Supports real iOS, tvOS, or visionOS devices via GitHub 4.8.0+, `copy_bundle.sh`, a `defaults` opt-in, and User Script Sandboxing off; macOS also disables App Sandbox and Library Validation.
- Includes live XCTest re-running, profiling and method tracing, command-line project flags, and an opt-in MCP server inside the app bundle.

You cannot add, remove, or reorder stored properties, alter non-final class method tables, or directly inject `private` symbols. Adding, renaming, or deleting files mid-session may require a rebuild.

Standalone bundle injection works on iOS 14+ simulators on Apple silicon without launching the app itself. GitHub releases are unsandboxed, while the Mac App Store build is sandboxed and can hit C header case-sensitivity errors. If you run into limits, the repository recommends trying InjectionNext.
