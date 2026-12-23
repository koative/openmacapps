---
name: "Scilab"
summary: "Runs numerical calculations, scripts and plots for engineering and science, with a block-diagram simulator built in."
category: "Education"
tags:
  - science
  - engineering
  - data-analysis
  - simulation
  - data-visualization
  - cross-platform
alternativeTo:
  - matlab
repository: "https://gitlab.com/scilab/scilab"
website: "https://www.scilab.org/"
license: "GPL-2.0"
licenseUrl: "https://gitlab.com/scilab/scilab/-/blob/main/COPYING"
download: "https://www.scilab.org/download/latest"
arch: both
notarized: true
freeDownload: true
homebrew: "scilab"
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources:
  - "https://gitlab.com/scilab/scilab"
  - "https://github.com/scilab/scilab"
  - "https://gitlab.com/scilab/scilab/-/blob/main/COPYING"
  - "https://github.com/scilab/scilab/blob/main/scilab/modules/m2sci/help/en_US/mfile2sci.xml"
  - "https://github.com/scilab/scilab/blob/main/scilab/modules/matio/help/en_US/loadmatfile.xml"
  - "https://www.scilab.org/about"
  - "https://www.scilab.org/software/scilab"
  - "https://www.scilab.org/download/latest"
  - "https://www.mathworks.com/products/matlab.html"
assets: [{"path": "./assets/icon.png", "source": "https://github.com/scilab/scilab/blob/main/scilab/desktop/images/icons/256x256/apps/scilabMacOS.png", "credit": "Scilab contributors", "license": "GPL-2.0; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

Scilab is where you type a matrix, solve a system and plot the answer without leaving the window. Commands run in a console, longer work goes into scripts in the built-in editor, and results open as graphs.

Hundreds of mathematical functions come with it, for:

- linear algebra, polynomials and differential equations
- optimization and statistics
- signal processing and control systems

Xcos, the bundled block-diagram editor, models dynamic systems such as hydraulic circuits and controllers, then simulates them. Extra toolboxes install from the ATOMS module manager and need an internet connection.

MATLAB is the closed product Scilab resembles most, but the two languages differ. The `mfile2sci` function converts MATLAB `.m` files to Scilab code, and `loadmatfile` reads MAT data files. Check converted scripts before you rely on them.

Scilab began at the French research institute INRIA, and a team at Dassault Systèmes develops it now. The code is under the GPL, version 2.

Version 2027.0.0, from October 2026, has separate disk images for Apple silicon and Intel Macs, each about 450 MB and notarized by Apple. A Java runtime is included in the app.
