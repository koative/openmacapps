---
name: "Prism Launcher"
summary: "Keeps separate Minecraft instances, each with its own mods and settings, and installs mods from Modrinth and CurseForge."
category: "Games"
tags: ["minecraft", "game-launcher", "mods"]
alternativeTo:
  - curseforge
  - minecraft-launcher
repository: "https://github.com/PrismLauncher/PrismLauncher"
website: "https://prismlauncher.org"
license: "GPL-3.0-only"
licenseUrl: "https://github.com/PrismLauncher/PrismLauncher/blob/develop/LICENSE"
download: "https://github.com/PrismLauncher/PrismLauncher/releases"
arch: both
notarized: true
freeDownload: true
homebrew: "prismlauncher"
featured: false
added: "2026-10-17"
verified: "2026-11-08"
sources: ["https://github.com/PrismLauncher/PrismLauncher", "https://github.com/PrismLauncher/PrismLauncher/blob/develop/LICENSE", "https://github.com/PrismLauncher/PrismLauncher/releases", "https://prismlauncher.org/", "https://raw.githubusercontent.com/PrismLauncher/PrismLauncher/develop/README.md", "https://github.com/PrismLauncher/PrismLauncher/releases/tag/11.1.1"]
assets: [{"path": "./assets/icon.png", "source": "https://github.com/PrismLauncher/PrismLauncher/blob/develop/program_info/org.prismlauncher.PrismLauncher_256.png", "credit": "Prism Launcher contributors", "license": "CC-BY-SA-4.0; project trademarks retained"}]
icon: "./assets/icon.png"
---

Prism Launcher keeps each Minecraft setup in its own instance. You create an instance, add mods or a modpack, and launch that setup.

Every instance has its own settings, mods and configuration, so a heavily modded pack and a plain game can exist side by side. Individual mods install and update from Modrinth and CurseForge inside the launcher, and it also installs and updates whole modpacks for you. CurseForge's own app covers many games but keeps to its own library, while Prism Launcher is for Minecraft alone and searches Modrinth too. You can manage more than one account.

The launcher is built with Qt and has no embedded web browser. You can customize its menu and switch to a custom theme.

Prism Launcher started as a fork of MultiMC and is not endorsed by that project. It is not affiliated with Mojang or Microsoft.

The macOS download is a ZIP or DMG holding a Universal app for Apple silicon and Intel, Developer ID-signed and notarized. Development builds of the latest code are offered too, and the project warns that they can be unstable. The launcher code is under GPL 3.0 only, and the logo and related artwork under CC BY-SA 4.0.
