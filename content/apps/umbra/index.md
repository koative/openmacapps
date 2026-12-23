---
name: "Umbra"
summary: "Metal-rendered code editor with a Sublime-style keymap, Java and Gradle tooling, and a built-in coding agent for your own models."
category: "Developer tools"
tags:
  - code-editor
  - text-editor
  - coding-agents
  - java
  - local-ai
alternativeTo:
  - sublime-text
  - github-copilot
  - windsurf
repository: "https://github.com/alex-cova/Penumbra"
website: "https://umbraeditor.com"
license: "Apache-2.0"
licenseUrl: "https://github.com/alex-cova/Penumbra/blob/main/LICENSE"
download: "https://github.com/alex-cova/Penumbra/releases/latest"
macos: "26"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/alex-cova/Penumbra"
  - "https://github.com/alex-cova/Penumbra/blob/main/LICENSE"
  - "https://github.com/alex-cova/Penumbra/blob/main/Umbra/README.md"
  - "https://github.com/alex-cova/Penumbra/releases/tag/1.7.1"
  - "https://umbraeditor.com"
  - "https://www.sublimetext.com/"
assets:
  - path: ./assets/icon.png
    source: https://github.com/alex-cova/Penumbra/releases/download/1.7.1/Umbra-1.7.1-macOS.zip
    credit: Umbra contributors
    license: Apache-2.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Umbra opens a project folder in a light editor window with an explorer, split panes, tabs and a command palette. Text is drawn with Metal, large files are memory-mapped, and multi-cursor editing, column selection, folding and a minimap work with a Sublime Text style keymap out of the box. Tree-sitter highlights Swift, Java, Kotlin, Go, Rust, JavaScript, TypeScript, Python and a dozen more formats.

Java gets the deepest support. Gradle projects sync, complete and run without a JVM IDE, with inspections, a test gutter, a debugger, coverage, profiling and class diagrams. Swift and TypeScript get completion, go to definition, find usages and rename.

- Git staging, commits, diff tabs and local history.
- An integrated terminal, a hex editor, CSV and Markdown previews and an `.http` request client.
- A coding agent docked beside the buffers that reads files, edits open tabs with undo, and runs shell commands after you approve.
- Plan, ask and auto permission modes, checkpoints you can revert, and project rules read from `AGENTS.md`.

The agent works with a model you bring: Meta's Model API, any OpenAI-compatible service, Ollama on your Mac, or on-device models through MLX or Apple Intelligence. Keys go in the Keychain.

Sublime Text is the closest model for the editing feel, and it is commercial, closed-source software. Umbra adds the Java tooling and the agent in the same window. Version 1.7.1 needs macOS 26 on Apple silicon, and it is signed and notarized. The repository also publishes Penumbra, the AppKit text engine underneath, as a Swift package for other apps.
