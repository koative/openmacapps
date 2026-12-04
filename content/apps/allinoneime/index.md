---
name: "AllInOneIME"
summary: "Input method that runs AI commands typed after @ in any text field, to rewrite, translate, ask, calculate or open apps."
category: "AI"
tags:
  - input
  - keyboard
  - translation
  - ai-writing
  - languages
  - source-available
repository: "https://github.com/MicroZ-LLC/AllInOneIME"
website: "https://allinoneime.com"
license: "FSL-1.1-ALv2"
sourceAvailability: "source-available"
licenseNotes: "FSL-1.1-ALv2: you may use, change and redistribute AllInOneIME for any purpose except a Competing Use, meaning a commercial product or service that substitutes for it or offers substantially similar functionality. Each release becomes available under the Apache-2.0 license two years after it is published. No trademark rights are granted."
licenseUrl: "https://github.com/MicroZ-LLC/AllInOneIME/blob/mainline/LICENSE"
download: "https://github.com/MicroZ-LLC/AllInOneIME/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/MicroZ-LLC/AllInOneIME"
  - "https://github.com/MicroZ-LLC/AllInOneIME/blob/mainline/LICENSE"
  - "https://github.com/MicroZ-LLC/AllInOneIME/releases/tag/v0.7.6"
  - "https://github.com/MicroZ-LLC/AllInOneIME/wiki"
  - "https://allinoneime.com"
assets:
  - path: ./assets/icon.png
    source: https://github.com/MicroZ-LLC/AllInOneIME/blob/mainline/Resources/AppIcon.icns
    credit: AllInOneIME contributors
    license: FSL-1.1-ALv2; upstream app icon, trademarks retained
icon: ./assets/icon.png
---

AllInOneIME installs as a macOS input method, so its commands work in any text field of any app. You type `@` at the start of a sentence, then whatever you have, and a list suggests what to do with it, the likeliest first. Press Return and it is done: `@3*7+2` puts in 23, `@saf` opens Safari, and `@call mom tomorrow 3pm` adds a reminder.

The named commands cover the common jobs.

- `@improve` polishes what you wrote and offers a few rewrites.
- `@translate` translates the sentence into the languages you choose.
- `@question` asks an AI model and shows the answer in place.
- `@agent` hands the text to a coding agent such as Claude Code or Gemini CLI.
- `@open` finds files and apps or opens a web address.

You bring your own AI provider and keys. Without the `@` prefix your keys go to the app as usual, and in English nothing goes online. The trigger symbol can be changed to `#`, `~` or another key, and your own scripts can run as commands.

Beyond English, it types Chinese pinyin, built on Rime and the rime-ice dictionary, as well as French, Korean Hangul and Hindi in Devanagari from Latin letters. A draft you leave half typed comes back when you return to the same field, but never in a password field. Remembering which field it belongs to relies on the Accessibility permission.

The disk image holds a notarized installer app with a Universal build for Apple silicon and Intel, which needs macOS 14 or later. Releases have been signed with a Developer ID since version 0.6.3. The code is public under the Functional Source License, which turns into Apache-2.0 for each release after two years.
