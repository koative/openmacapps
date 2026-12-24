---
name: "Eleven"
summary: "Reverse-engineering app for binaries and Android APKs, where an AI coding agent you bring reads, renames and patches code."
category: "Developer tools"
tags:
  - reverse-engineering
  - debugging
  - coding-agents
alternativeTo:
  - ida-pro
repository: "https://github.com/Zfinix/eleven"
website: "https://eleven.chizi.app"
license: "Apache-2.0"
licenseUrl: "https://github.com/Zfinix/eleven/blob/main/LICENSE"
download: "https://github.com/Zfinix/eleven/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
icon: "./assets/icon.png"
sources:
  - "https://github.com/Zfinix/eleven"
  - "https://github.com/Zfinix/eleven/blob/main/LICENSE"
  - "https://github.com/Zfinix/eleven/releases"
  - "https://eleven.chizi.app"
assets:
  - path: "./assets/icon.png"
    source: "https://github.com/Zfinix/eleven/blob/main/app/script/macos-icon/Eleven.icns"
    credit: "Zfinix (Eleven contributors)"
    license: "Apache-2.0; upstream app icon, trademarks retained"
---

Drop a Mach-O, ELF, or PE binary, an Android APK, a GPU kernel, a shader, or an ML model into Eleven to inspect it beside an AI coding agent. You bring any agent that speaks the Agent Client Protocol, such as Claude, Codex, Gemini, Cursor, or OpenCode. Through built-in MCP tools, the agent opens functions, renames them, adds notes, changes types, and proposes patches; you can also select lines to ask about or explain.

Native code uses Rizin for quick opens or Ghidra 12.x with Java 21 through REA for clearer pseudocode, while Android APKs use jadx and optional apktool. You can inspect pseudocode, assembly, control-flow graphs, cross-references, and strings, diff two builds, or debug under LLDB. Every change logs its author and can be undone. Patches write to a copy, leaving the original untouched, and Cmd+S saves everything into one `.eleven` file.

Unlike IDA Pro, Eleven is open source under Apache 2.0 and pairs external analysis engines with your own agent. It requires macOS 14 or later on Apple silicon and is signed and notarized by Apple.

The README's installer is a shell script, and first launch downloads or reuses Rizin, Ghidra 12.x with Java 21, and needed agent adapters. Android analysis also needs jadx.
