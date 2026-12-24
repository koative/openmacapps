---
name: "TextMate"
summary: "A Mac text editor with language bundles, snippets, commands, and project navigation."
category: "Developer tools"
tags: ["code-editor", "text-editor", "native"]
alternativeTo: ["sublime-text", "notepad-plus-plus"]
repository: "https://github.com/textmate/textmate"
website: "https://github.com/textmate/textmate"
license: "GPL-3.0-or-later"
licenseUrl: "https://github.com/textmate/textmate/blob/master/LICENSE"
download: "https://macromates.com/download"
macos: "10.12"
arch: both
notarized: true
freeDownload: true
homebrew: "textmate"
featured: false
added: "2026-10-17"
verified: "2026-11-08"
sources: ["https://github.com/textmate/textmate", "https://github.com/textmate/textmate/blob/master/LICENSE", "https://macromates.com/download", "https://raw.githubusercontent.com/textmate/textmate/master/README.md", "https://macromates.com/", "https://github.com/textmate/textmate/releases/tag/v2.0.23", "https://www.sublimetext.com/buy", "https://notepad-plus-plus.org/"]
icon: "./assets/icon.png"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/textmate/textmate/releases/download/v2.0.23/TextMate_2.0.23.tbz", "credit": "Allan Odgaard / MacroMates", "license": "TextMate is a trademark of Allan Odgaard; icon ships only in the official release bundle (TextMate.app/Contents/Resources/TextMate.icns), not in the GPL-3.0 source repository; no license granted; used unmodified (256px representation extracted) only to identify the app in a non-commercial directory"}]
---

TextMate edits code and structured text, and its support for languages, markup systems and workflows comes from bundles. You install more bundles from Preferences, under Bundles.

- Multiple carets let you change several places at once or swap pieces of code.
- Snippets carry placeholders and transformations, so a stored piece of text adapts to the context where you insert it.
- Commands are scripts in any language that reads stdin, writes stdout and uses environment variables.
- Macros can be saved for reuse, or recorded once as a scratch macro and replayed straight away.
- File search shows matches in a list you can step through, extract text from or preview replacements in.

Scoped settings attach key shortcuts and settings to a scope selector, which helps when one file mixes languages, a project uses its own build system or third-party code has different formatting. Settings can also go in a `.tm_properties` file, in your home folder or at the root of a project. The file browser marks files changed under version control, and you can open a diff of the current file or commit a subset of changes. Clipboard history, themes, code folding and a live HTML and Markdown preview are built in.

TextMate 2.0.23 is a Universal app for Apple silicon and Intel that needs macOS 10.12 or later. It is Developer ID-signed and notarized.

Sublime Text covers similar ground with multiple selections and packages, and it needs a paid license for continued use after evaluation. Notepad++ is built for Windows. TextMate's source is GPL version 3 or later, and the name is a trademark of its author, Allan Odgaard.
