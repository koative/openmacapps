---
name: "mSIGNS"
summary: "Builds HTML email signatures from 30 templates and exports them for Apple Mail, Gmail, Outlook and other clients."
category: "Productivity"
tags: ["email-signature", "apple-mail", "html", "offline"]
repository: "https://github.com/starbudweiser/mSIGNS"
website: "https://starbudweiser.github.io/wshowcase/#mSIGNS"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mSIGNS/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mSIGNS/releases/latest"
macos: "15"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-03"
verified: "2026-12-03"
sources: ["https://github.com/starbudweiser/mSIGNS", "https://github.com/starbudweiser/mSIGNS/blob/main/LICENSE", "https://github.com/starbudweiser/mSIGNS/releases/tag/v1.0.0", "https://github.com/starbudweiser/mSIGNS/blob/main/README.md"]
screenshots: [{"src": "./assets/screenshot.png", "alt": "The mSIGNS window in dark mode with a template list on the left and a preview of a clapperboard-style signature in a sample email, with install and copy buttons.", "source": "https://github.com/starbudweiser/mSIGNS/blob/main/docs/img/atelier-en.png", "credit": "mSIGNS authors"}]
assets: [{"path": "./assets/screenshot.png", "source": "https://github.com/starbudweiser/mSIGNS/blob/main/docs/img/atelier-en.png", "credit": "mSIGNS authors", "license": "MIT (mSIGNS repository)"}, {"path": "./assets/icon.png", "source": "https://github.com/starbudweiser/mSIGNS/releases/download/v1.0.0/mSIGNS-1.0.0.zip", "credit": "mSIGNS authors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

mSIGNS builds HTML email signatures on your Mac and installs them in your mail app. Pick one of 30 templates, fill in your details, check the preview in light and dark mail, then copy the HTML or install it straight into Apple Mail. No online account is involved.

- Templates: 10 classic layouts, 12 signature designs and 8 layouts for trades such as a sound studio or a care practice.
- Import: reads existing signatures, sent messages, Contacts cards and HTML files without changing them, so you do not retype your details.
- Photo and logo designer: six frame shapes, crop, zoom, outlines, filters and a transparent background. Face centering runs offline through Apple's Vision framework.
- Pen, Photologo and Animated studios: a handwritten signature, a watermark and an animated GIF under 50 KB. Outlook shows only the first frame.
- Random engine: recomposes variants from your details, with locks on template, palette, font and visual.
- Export: Apple Mail, Gmail, Outlook, Thunderbird, Spark, webmail, iOS Mail and a CSV batch for a team.

Social icons are rendered as Retina PNG files, so dark mode does not invert their colors. Optional AI image generation uses your own Gemini key, which is kept in the macOS keychain.

The release is built for Apple silicon, requires macOS 15 and is notarized. The interface comes in French, English, Spanish and Italian.
