---
name: "Godot Engine"
summary: "A 2D and 3D game engine with a built-in editor, its own GDScript language and optional C# support."
category: "Developer tools"
tags: ["game-engine", "game-development", "3d", "cross-platform"]
repository: "https://github.com/godotengine/godot"
website: "https://godotengine.org"
license: "MIT"
licenseUrl: "https://github.com/godotengine/godot/blob/master/LICENSE.txt"
download: "https://godotengine.org/download/macos/"
macos: "10.13"
arch: both
notarized: true
homebrew: "godot"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-11-02"
sources: ["https://github.com/godotengine/godot", "https://github.com/godotengine/godot/blob/master/LICENSE.txt", "https://github.com/godotengine/godot/blob/master/misc/logo/LICENSE.txt", "https://godotengine.org/download/macos/", "https://docs.godotengine.org/en/stable/about/system_requirements.html", "https://github.com/godotengine/godot/releases"]
icon: "./assets/icon.png"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Godot editor in the 3D workspace, with a lit sci-fi scene in the viewport and the scene tree and files on the left."
    source: "https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/getting_started/introduction/img/editor_intro_workspace_3d.webp"
    credit: "Juan Linietsky, Ariel Manzur and the Godot community"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/godotengine/godot/blob/master/misc/dist/macos_tools.app/Contents/Resources/GodotLG.icns", "credit": "Andrea Calabró (Godot logo) and Godot Engine contributors", "license": "CC-BY-4.0 (Godot logo artwork, see ICON-LICENSE.txt); trademarks retained"}, {"path": "./assets/screenshot.webp", "source": "https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/getting_started/introduction/img/editor_intro_workspace_3d.webp", "credit": "Juan Linietsky, Ariel Manzur and the Godot community", "license": "CC-BY-3.0; Godot documentation screenshot, trademarks retained"}]
---

Godot is a full game engine whose editor is itself a desktop app. You build games as trees of nodes and scenes, write behaviour in GDScript, a Python-like language made for the engine, and preview the result straight from the editor. It covers 2D and 3D work, with physics, animation, UI, audio and shader tools, and it exports to desktop, mobile and the web.

The macOS download is a universal build for Apple silicon and Intel, code-signed and notarized. A separate .NET build adds C# scripting and needs the .NET SDK installed. Per the system requirements page, the Compatibility renderer runs on macOS 10.13 or later, the Vulkan-based Forward+ and Mobile renderers need macOS 10.15, and their Metal backend needs macOS 13.
