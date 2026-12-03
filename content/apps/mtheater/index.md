---
name: "mTHEATER"
summary: "Lists upcoming movies and series in a poster grid or calendar and plays their trailers, with portals in your language."
category: "Media"
tags: ["movies", "tv-series", "trailers", "calendar", "watchlist"]
repository: "https://github.com/starbudweiser/mTHEATER"
website: "https://starbudweiser.github.io/wshowcase/#mTHEATER"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mTHEATER/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mTHEATER/releases/latest"
freeDownload: true
macos: "14"
arch: apple-silicon
notarized: true
featured: false
added: "2026-12-03"
verified: "2026-12-03"
sources: ["https://github.com/starbudweiser/mTHEATER", "https://github.com/starbudweiser/mTHEATER/blob/main/LICENSE", "https://github.com/starbudweiser/mTHEATER/releases/tag/v1.0.1", "https://github.com/starbudweiser/mTHEATER/blob/main/README.md"]
screenshots: [{"src": "./assets/screenshot.png", "alt": "The mTHEATER poster grid of upcoming movies in the sand light theme, with fictional demo films, the Movies filter and the English portal selected.", "source": "https://github.com/starbudweiser/mTHEATER/blob/main/docs/screenshot.png", "credit": "mTHEATER authors"}]
assets:
  - path: ./assets/icon.png
    source: https://github.com/starbudweiser/mTHEATER/releases/download/v1.0.1/mTHEATER-1.0.1-macOS.zip
    credit: mTHEATER authors
    license: MIT; upstream app icon, trademarks retained
  - path: ./assets/screenshot.png
    source: https://github.com/starbudweiser/mTHEATER/blob/main/docs/screenshot.png
    credit: mTHEATER authors
    license: MIT (mTHEATER repository)
icon: ./assets/icon.png
---

mTHEATER opens on a grid of upcoming movie releases. Click a poster to read the synopsis, watch the trailers inside the app, see the cast and photos, and check release dates by country. A calendar view shows the same list beside the full sheet, and a filter switches between movies and series.

You choose the content language: French, English, Italian or Spanish. Posters and trailers come only from the film portals of that language, such as AlloCiné, SensaCine, ComingSoon.it, MYmovies.it and Rotten Tomatoes, plus TVMaze and TMDb. mTHEATER reads their public pages and is not affiliated with any of them. A portal that changes its pages can drop out until the app is updated.

- Search for a title or a person, with person pages that list biography and credits.
- A watchlist stays on your Mac across languages.
- A built-in player plays trailers; Esc closes the player, then the sheet.
- An optional TMDb API key, kept in the macOS Keychain, adds posters, release dates and people.
- Sand light and dark themes.

When a synopsis or biography is missing, the app sends the English text to MyMemory for translation and marks the result as translated. The developer says there is no account and no analytics. The release needs macOS 14 on Apple silicon and is notarized.
