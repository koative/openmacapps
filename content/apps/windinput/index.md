---
name: "WindInput"
summary: "Types Chinese with Wubi 86, custom code tables, full Pinyin or Shuangpin through a lightweight input method."
category: "Productivity"
tags: ["input", "keyboard", "languages", "cross-platform"]
repository: "https://github.com/huanfeng/WindInput"
website: "https://windinput.com"
license: "GPL-3.0"
licenseUrl: "https://github.com/huanfeng/WindInput/blob/main/LICENSE"
download: "https://github.com/huanfeng/WindInput/releases/latest"
macos: "12"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/huanfeng/WindInput"
  - "https://github.com/huanfeng/WindInput/blob/main/LICENSE"
  - "https://github.com/huanfeng/WindInput/releases/tag/v0.136.0"
  - "https://windinput.com"
  - "https://windinput.com/docs/reference/macos"
assets:
  - path: ./assets/icon.png
    source: https://github.com/huanfeng/WindInput/blob/main/wind_macos/Sources/WindInputApp/Resources/AppIcon.icns
    credit: WindInput contributors
    license: GPL-3.0; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

WindInput, 清风输入法 in Chinese, is an input method for typing Chinese characters. It was built first for Wubi 86 and other shape-based code tables, and also handles full Pinyin, Shuangpin and a mixed mode. After installing, you add it in System Settings under Keyboard, Text Input, and then pick it from the input menu like any other keyboard.

Schemes are plain files that define how keystrokes turn into candidates, so third-party code tables can be dropped in. Typing aids include auxiliary codes, fuzzy Pinyin and Pinyin error correction.

- A separate settings app changes options visually, and changes apply at once.
- Light and dark themes follow the system, and custom skins come from the project's market.
- Phrases can trigger actions, such as opening a web address, starting a program or sending keystrokes.
- Sync between devices is off by default. It can use the project's service or your own WebDAV or S3 storage, with end-to-end encryption.

The engine is written in Rust and runs as a background service, with a Swift client built on Apple's Input Method Kit. The same engine powers the Windows, Linux and Android versions.

On the Mac it needs macOS 12 or later. The installer is a single PKG with a Universal build for Apple silicon and Intel. Neither the package nor the app is signed with a Developer ID or notarized, so Gatekeeper blocks it until you allow it in Privacy & Security, and it then needs the Accessibility permission. The interface and documentation are mainly in Simplified Chinese.
