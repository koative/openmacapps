---
name: "mFONTS"
summary: "Organizes fonts into libraries and collections, activates them on demand and turns your handwriting into a font."
category: "Design"
tags: ["fonts", "library", "tagging", "previews", "organization", "menu-bar", "handwriting"]
repository: "https://github.com/starbudweiser/mFONTS"
website: "https://starbudweiser.github.io/wshowcase/#mFONTS"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mFONTS/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mFONTS/releases/latest"
macos: "14"
arch: both
notarized: true
freeDownload: true
featured: false
added: "2026-11-21"
verified: "2026-12-19"
sources: ["https://github.com/starbudweiser/mFONTS", "https://github.com/starbudweiser/mFONTS/blob/main/LICENSE", "https://github.com/starbudweiser/mFONTS/releases/tag/v1.11.2", "https://github.com/starbudweiser/mFONTS/blob/main/README.md", "https://github.com/starbudweiser/mPLUME"]
screenshots: [{"src": "./assets/screenshot.png", "alt": "The mFONTS library with a Posters collection open: a grid of live previews for each family, filter bar above, and libraries, smart lists and collections in the sidebar.", "source": "https://github.com/starbudweiser/mFONTS/blob/main/docs/screenshot.png", "credit": "mFONTS authors"}]
assets: [{"path": "./assets/screenshot.png", "source": "https://github.com/starbudweiser/mFONTS/blob/main/docs/screenshot.png", "credit": "mFONTS authors", "license": "MIT (mFONTS repository)"}, {"path": "./assets/icon.png", "source": "https://github.com/starbudweiser/mFONTS/blob/main/assets/icon-1024.png", "credit": "mFONTS authors", "license": "MIT (mFONTS repository)"}]
icon: ./assets/icon.png
---

mFONTS keeps your fonts in a catalogue where you browse, sort and activate them without installing every file. Fonts are referenced where they already sit, never copied. You group them into libraries and collections, tag them, mark favorites and filter by status, properties or language, and a filtered view can be saved as a collection. Smart lists show active, inactive and auto-activated fonts, and another list shows duplicates.

Previews render the real fonts in a grid or a list, with your own sample text and size. Activation goes through Core Text, either for the current session or persistently, and works per family or in batches.

Activation can also follow your documents. Open a file through mFONTS and it activates the fonts the document asks for, then opens it in its usual app. It can also watch documents opened in apps such as Pages, Photoshop, InDesign, Word and DaVinci Resolve. It reads font names from formats including PSD, PDF, IDML, DOCX and Pages. Extensions for Photoshop and InDesign can be installed from the app.

A Find fonts drawer searches the free catalogues of Fontsource, which includes Google Fonts, plus Fontshare and Font Squirrel. A family you pick is downloaded into a Downloaded library and activated. Logins for other font sites are kept in the macOS Keychain.

The Workshop in the sidebar builds a font from your handwriting. You print a three-page sheet, write on it and drop the scan or photos onto the window, or fill the sheet in on a tablet. From the letters, accents, punctuation and a short sample text, mFONTS sets spacing, kerning and joins, with alternate shapes so a repeated letter varies. The font is exported as TTF, OTF or WOFF2, or installed directly.

The companion Android app, [mPLUME](https://github.com/starbudweiser/mPLUME), records each letter with a stylus instead of paper. It sends the strokes to the Mac over Wi-Fi or Bluetooth after a one-time pairing with a four-digit code, and can also make a font on the tablet alone.

Existing Right Fonts users can import its libraries, collections, tags and preferences read-only; Right Fonts itself is left untouched. mFONTS is not affiliated with it. The app can run at login as a menu bar service, its interface is in French, English, Spanish and Italian, and it updates from GitHub releases. The release is a universal build for Apple silicon and Intel, requires macOS 14, and is Developer ID signed and notarized.
