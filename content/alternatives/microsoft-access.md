---
name: Microsoft Access
vendor: Microsoft
website: https://www.microsoft.com/en-us/microsoft-365/access
category: Productivity
summary: A desktop database for Windows where you build tables, queries, forms and reports without setting up a server.
sources:
  - https://www.microsoft.com/en-us/microsoft-365/access
  - https://support.microsoft.com/en-us/office/introduction-to-the-access-learning-page-a5ffb1ef-4cc4-4d79-a862-e2dda6ef38e6
  - https://www.libreoffice.org/discover/base/
  - https://www.libreoffice.org/get-help/system-requirements/
  - https://www.openoffice.org/product/base.html
verified: '2026-12-23'
onMac: false
---

There is no Microsoft Access for Mac. Microsoft sells it for Windows PCs only, even though Word and Excel run on both. Offices use it to keep customers, stock or orders in linked tables, with entry forms and printed reports on top.

LibreOffice is the nearest thing on macOS. Its Base module builds tables, queries, forms and reports, and it needs a Java Development Kit installed. Apache OpenOffice has its own Base with wizards for the same four parts and ready-made table designs, but its Mac build is Intel-only. DB Browser for SQLite covers less and is easier to live with: you design tables, edit rows in a grid and run queries on a single file. It has no form designer.

To move data, export each Access table as CSV, which DB Browser for SQLite imports. No listed app runs a finished Access application, so its forms, macros and VBA code have to be rebuilt.
