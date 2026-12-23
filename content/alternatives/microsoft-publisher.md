---
name: Microsoft Publisher
vendor: Microsoft
website: https://support.microsoft.com/en-us/office/microsoft-publisher-will-no-longer-be-supported-after-october-2026-ee6302a2-4bc7-4841-babf-8e9be3acbfd7
category: Design
summary: A Windows page layout program for flyers, newsletters, brochures, cards and labels, retired by Microsoft in October 2026.
sources:
  - https://support.microsoft.com/en-us/office/microsoft-publisher-will-no-longer-be-supported-after-october-2026-ee6302a2-4bc7-4841-babf-8e9be3acbfd7
  - https://learn.microsoft.com/en-us/lifecycle/products/publisher-2021
  - https://books.libreoffice.org/en/GS75/GS7510-FileFormatsSecurityExporting.html
  - https://github.com/scribusproject/scribus/tree/master/scribus/plugins/import/pub
verified: '2026-12-23'
onMac: false
---

Microsoft retired Publisher in October 2026. Microsoft 365 subscribers lost access from October 1, and support for the versions sold outright ended on October 13, though those copies still run. It was a Windows program for flyers, newsletters and cards, and it never came to the Mac.

Scribus is the closest replacement: linked text frames, color management and PDF files a print shop accepts. It has an import filter for `.pub` files. LibreOffice opens them too, in its Draw module, from Publisher 98 to 2010. Draw is the simpler choice for a one-page flyer. DesignCraft works more like InDesign, with parent pages and styles, but it is a pre-alpha and does not list `.pub` among its imports.

Expect to repair imported layouts, and no listed app saves back to `.pub`. If a copy of Publisher still opens on a PC, export a PDF of each document first, so you have a reference to rebuild from.
