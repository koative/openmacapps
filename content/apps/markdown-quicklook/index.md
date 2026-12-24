---
name: "Markdown Quick Look"
summary: "Finder Quick Look previews that render Markdown files with a GitHub-style layout, plus a menu-bar switch back to source."
category: "Utilities"
tags:
  - quick-look
  - markdown
  - finder
  - previews
repository: "https://github.com/ruspg/markdown-quicklook"
website: "https://github.com/ruspg/markdown-quicklook"
license: "MIT"
licenseUrl: "https://github.com/ruspg/markdown-quicklook/blob/main/LICENSE"
download: "https://github.com/ruspg/markdown-quicklook/releases/latest"
macos: "13"
arch: both
notarized: false
freeDownload: true
featured: false
added: "2026-11-06"
verified: "2026-12-24"
sources:
  - "https://github.com/ruspg/markdown-quicklook"
  - "https://github.com/ruspg/markdown-quicklook/blob/main/LICENSE"
  - "https://github.com/ruspg/markdown-quicklook/releases"
---

Press Space on a Markdown file in Finder and read a formatted page instead of raw source text. Markdown Quick Look wraps PreviewMarkdown with a compact theme and renders through TextKit without CSS or a WebView.

- Sets Helvetica Neue body text, Menlo inline code, tinted code blocks, and left-ruled blockquotes in a centered 45em column.
- Adapts to light and dark mode with matching table borders and weighted column widths to limit mid-word wrapping.
- Adds the QLToggle menu-bar icon to switch both preview and thumbnail extensions between rendered Markdown and plain text.
- Displays pluginkit status, optional Launch at Login, and a Quick Look restart action.
- Keeps PreviewMarkdown's Settings window for overriding fonts, sizes, colors, margins, and line spacing.

After toggling, press Space twice, because Quick Look caches the prior view. Thumbnails look plainer than previews, and tables with six or more columns still wrap poorly inside the column width.

It requires macOS 13 or later on Apple silicon or Intel. Builds are ad-hoc signed and not notarized. The quarantine flag must be cleared before macOS loads the extensions. You can run the README's curl-to-bash install script (read it first) or build with full Xcode and network access for Swift packages. The wrapper is MIT licensed; PreviewMarkdown uses its own upstream license.
