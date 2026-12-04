---
name: "mKOBO"
summary: "Searches free, legal libraries for books, comics and audiobooks and copies your picks to a Kobo e-reader over USB."
category: "Media"
tags: ["ebooks", "kobo", "public-domain", "audiobooks"]
repository: "https://github.com/starbudweiser/mKOBO"
website: "https://starbudweiser.github.io/wshowcase/#mKOBO"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mKOBO/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mKOBO/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-03"
verified: "2026-12-03"
sources: ["https://github.com/starbudweiser/mKOBO", "https://github.com/starbudweiser/mKOBO/blob/main/LICENSE", "https://github.com/starbudweiser/mKOBO/releases/tag/v1.3.0", "https://github.com/starbudweiser/mKOBO/blob/main/README.md"]
screenshots: [{"src": "./assets/screenshot.png", "alt": "The mKOBO window in dark mode showing Sherlock Holmes search results as book cover thumbnails, three selected, with the free libraries list and the Copy to Drive button.", "source": "https://github.com/starbudweiser/mKOBO/blob/main/docs/screenshot.png", "credit": "mKOBO authors"}]
assets: [{"path": "./assets/screenshot.png", "source": "https://github.com/starbudweiser/mKOBO/blob/main/docs/screenshot.png", "credit": "mKOBO authors", "license": "MIT (mKOBO repository)"}, {"path": "./assets/icon.png", "source": "https://github.com/starbudweiser/mKOBO/releases/download/v1.3.0/mKOBO-1.3.0-macOS-arm64.zip", "credit": "mKOBO authors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

mKOBO searches free, legal libraries for books, comics and audiobooks and copies the ones you pick to a Kobo e-reader over USB-C. Type a title, filter by type and language, tick what you want and press the send button. Results show as thumbnails or as a list.

It queries Project Gutenberg, Wikisource, Internet Archive, LibriVox, the Bibliothèque électronique du Québec and Pepper&Carrot. mKOBO hosts no books itself. Public-domain rules differ by country, so check a title's status where you live.

- With no Kobo plugged in, copy to a Google Drive folder instead and read the files on your phone. You choose the folder in the settings.
- Audiobooks are copied as MP3Z files, which the Kobo's basic, unofficial player reads over Bluetooth headphones. Eject the e-reader afterwards so it imports them; they appear under the file name.
- A Huion Note E tablet can receive the same files over USB, through the bundled libmtp and libusb libraries. The tablet has no built-in reader, so you install a reading app on it. The release notes say this was tested only with a simulated tablet.
- The Kobo store opens in a built-in browser. Sign in once and the session stays. Store books reach the e-reader through your Kobo account, and an unprotected file you download there can be sent from mKOBO.
- Converting EPUB to KEPUB, which adds Kobo pagination and reading statistics, relies on the kepubify tool. It is not bundled, so install it with `brew install kepubify`. Without it, EPUB files go over unchanged.

The release is built for Apple silicon, requires macOS 14 and is notarized. The interface follows your Mac's language: French, English, Spanish or Italian.
