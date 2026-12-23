---
name: "mZSH"
summary: "Configures zsh and iTerm from a window with a live preview, so you do not edit dotfiles by hand."
category: "Developer tools"
tags: ["zsh", "shell", "iterm", "dotfiles", "oh-my-zsh"]
repository: "https://github.com/starbudweiser/mZSH"
website: "https://github.com/starbudweiser/mZSH"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mZSH/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mZSH/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources: ["https://github.com/starbudweiser/mZSH", "https://github.com/starbudweiser/mZSH/blob/main/LICENSE", "https://github.com/starbudweiser/mZSH/releases/tag/v1.0.0", "https://github.com/starbudweiser/mZSH/blob/main/README.md"]
screenshots: []
assets: [{"path": "./assets/icon.png", "source": "https://github.com/starbudweiser/mZSH/releases/download/v1.0.0/mZSH-1.0.0.zip", "credit": "mZSH authors", "license": "MIT (mZSH repository)"}]
icon: ./assets/icon.png
---

mZSH sets up your shell from a window. You choose a theme and plugins, adjust the prompt, and watch a real zsh inside the app update as you go. On first launch it shows what it found on your Mac and changes nothing until you agree.

The settings it manages include:

- Oh My Zsh themes and plugins, loaded by mZSH's own loader;
- a prompt editor;
- aliases, PATH entries and environment variables;
- API keys, stored in the macOS Keychain;
- an iTerm dynamic profile for colors, font and cursor.

Your own themes and plugins go in `~/.config/mzsh/perso`, where they take priority over the Oh My Zsh ones with the same role. That folder is the place for anything you wrote yourself and want to keep.

A backup is made before every change, and your original configuration is copied before the first one. One button returns Terminal to a stock setup if you would rather start over.

mZSH needs git, which comes with the Xcode command line tools. It runs on macOS 14 or later on Apple silicon, and the release is notarized. Its text is available in French, English, Spanish and Italian.
