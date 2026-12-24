---
name: "Ada Studio"
summary: "Editor for the Ada Swift game engine, for building 2D and 3D games."
category: "Developer tools"
tags:
  - game-engine
  - games
  - 2d
  - 3d
repository: "https://github.com/AdaEngine/Ada"
website: "https://adaengine.org"
license: "MIT"
licenseUrl: "https://github.com/AdaEngine/Ada/blob/main/LICENSE"
download: "https://github.com/AdaEngine/Ada/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/AdaEngine/Ada"
  - "https://github.com/AdaEngine/Ada/blob/main/LICENSE"
  - "https://github.com/AdaEngine/Ada/releases/tag/editor-v1.0.0-20261013"
  - "https://adaengine.org"
  - "https://github.com/AdaEngine/Ada/releases/tag/v1.1.0"
  - "https://github.com/AdaEngine/Ada/blob/main/Sources/AdaEngine/AdaEngine.docc/Articles/Studio/StudioGuide.md"
  - "https://github.com/AdaEngine/Ada/blob/main/Sources/AdaEngine/AdaEngine.docc/Articles/Studio/StudioCLI.md"
  - "https://github.com/AdaEngine/Ada/blob/main/Sources/AdaEngine/AdaEngine.docc/Articles/Studio/StudioCloudAI.md"
  - "https://github.com/AdaEngine/Ada/blob/v1.1.0/Editor/project.yml"
assets:
  - path: ./assets/icon.png
    source: https://github.com/AdaEngine/Ada/releases/download/editor-v1.0.0-20261013/AdaEngine-1.0.0-20261013-macOS.zip
    credit: Ada Studio contributors
    license: MIT; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

Ada Studio is where you put together a game for AdaEngine, the Swift engine for 2D and 3D titles. You create or open a project, arrange scenes in a viewport with a hierarchy and Inspector, write code and run the game. Scripted projects use AdaScript, the engine's own language, while projects with native Swift code also use Swift Package Manager.

The 1.1.0 release added more authoring tools:

- 3D level building with CSG solids and cuts, terrain sculpting and decals.
- A Shader Graph for materials and an editor for 2D particle effects.
- Skeletal animation on a timeline and animation graph, with full-body IK.

An AI agent can work on the project. Ada Cloud Pro is an optional subscription that includes monthly AI credits, and prompts sent to it go through Ada's servers. Projects with older custom Metal or GLSL shaders have to move them to WESL.

The current Mac download is for Apple silicon only and needs macOS 15 or later. Its release labels the archive as notarized. Exporting games and building Swift code rely on tools installed separately, such as Xcode and Python 3. The bundled `adastudio` command can validate, test and package projects from Terminal.
