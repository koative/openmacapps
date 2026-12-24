---
name: "mDROiD"
summary: "Runs Android apps in their own Mac windows for testing, from a virtual machine, an emulator or a connected phone."
category: "Developer tools"
tags: ["android", "android-development", "emulator", "adb", "scrcpy"]
repository: "https://github.com/starbudweiser/mDROiD"
website: "https://github.com/starbudweiser/mDROiD"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mDROiD/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mDROiD/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources: ["https://github.com/starbudweiser/mDROiD", "https://github.com/starbudweiser/mDROiD/blob/main/LICENSE", "https://github.com/starbudweiser/mDROiD/releases/tag/v1.1.2", "https://github.com/starbudweiser/mDROiD/blob/main/README.md"]
screenshots: []
assets: [{"path": "./assets/icon.png", "source": "https://github.com/starbudweiser/mDROiD/releases/download/v1.1.2/mDROiD-1.1.2.zip", "credit": "mDROiD authors", "license": "MIT (mDROiD repository)"}]
icon: ./assets/icon.png
---

mDROÏD opens each Android app in a separate macOS window so you can run and test it next to your editor. The app can come from a virtual machine that mDROÏD starts with QEMU, from an Android SDK emulator you already have, or from a phone connected by USB or Wi-Fi.

You choose a screen profile, such as a phone, a tablet or a foldable, and its orientation. An Android app can also get its own launcher, to keep in the Dock or start from Spotlight.

The developer tools include:

- APK installation by drag and drop;
- automatic reinstallation when a watched APK is rebuilt;
- a live Logcat console filtered by package and level;
- one-click screenshots;
- a shared clipboard and Mac notifications.

There is setup to do. mDROÏD relies on `qemu`, `android-platform-tools` and `scrcpy`, installed through Homebrew with guidance on first launch. The standalone virtual machine also needs an Android ARM64 disk image that you import yourself, for example a LineageOS build. Google Play Services are not included.

It requires an Apple silicon Mac with macOS 15 or later. The release is notarized and updates itself. The interface is in French, English, Spanish and Italian.
