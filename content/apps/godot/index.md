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
macos: "11"
arch: both
notarized: true
homebrew: "godot"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
sources: ["https://github.com/godotengine/godot", "https://github.com/godotengine/godot/blob/master/LICENSE.txt", "https://github.com/godotengine/godot/blob/master/misc/logo/LICENSE.txt", "https://godotengine.org/download/macos/", "https://docs.godotengine.org/en/stable/about/system_requirements.html", "https://github.com/godotengine/godot/releases"]
icon: "./assets/icon.png"
screenshots:
  - src: ./assets/screenshot.webp
    alt: "Godot editor in the 3D workspace, with a lit sci-fi scene in the viewport and the scene tree and files on the left."
    source: "https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/getting_started/introduction/img/editor_intro_workspace_3d.webp"
    credit: "Juan Linietsky, Ariel Manzur and the Godot community"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/godotengine/godot/blob/master/misc/dist/macos_tools.app/Contents/Resources/GodotLG.icns", "credit": "Andrea Calabró (Godot logo) and Godot Engine contributors", "license": "CC-BY-4.0 (Godot logo artwork, see ICON-LICENSE.txt); trademarks retained"}, {"path": "./assets/screenshot.webp", "source": "https://github.com/godotengine/godot-docs/blob/a272665d44635ec24da0d73835198b3273c58053/getting_started/introduction/img/editor_intro_workspace_3d.webp", "credit": "Juan Linietsky, Ariel Manzur and the Godot community", "license": "CC-BY-3.0; Godot documentation screenshot, trademarks retained"}]
---

Build a game in Godot by arranging nodes into scenes, attaching scripts to them and pressing play to try the result from the editor. Scripts are written in GDScript, the engine's own language. A separate .NET build adds C# and needs the .NET SDK installed.

2D and 3D projects share one interface. A finished game exports to macOS, Windows, Linux, Android, iOS and the web, and console releases are possible through other routes listed by the project. Export templates are a separate download.

The engine is under the MIT license, so you owe no royalties and the games you make are yours. Development is community run and supported by the non-profit Godot Foundation.

The minimum macOS version depends on your Mac and renderer:

- Intel Macs need macOS 11 for the Compatibility renderer.
- Intel Macs need macOS 12 for the Forward+ and Mobile renderers.
- Apple silicon Macs need macOS 13.

Apple silicon and Intel have separate downloads, each code-signed and notarized. There is no installer: unzip the editor and run it. Godot is also sold through itch.io, Steam and the Epic Games Store, though those store versions lack C# support.
