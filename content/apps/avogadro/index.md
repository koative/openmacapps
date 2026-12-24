---
name: "Avogadro"
summary: "A molecular editor and visualizer for building, viewing and analysing molecules and materials in 3D."
category: "Education"
tags:
  - science
  - 3d
  - visualization
  - plugins
  - cross-platform
repository: https://github.com/OpenChemistry/avogadroapp
website: https://avogadro.cc
license: "BSD-3-Clause"
licenseUrl: https://github.com/OpenChemistry/avogadroapp/blob/master/LICENSE
download: https://avogadro.cc/install/
arch: both
homebrew: "avogadro"
freeDownload: true
featured: false
added: "2026-11-02"
verified: "2026-12-24"
icon: ./assets/icon.png
sources:
  - https://github.com/OpenChemistry/avogadroapp
  - https://github.com/OpenChemistry/avogadroapp/blob/master/LICENSE
  - https://github.com/OpenChemistry/avogadrolibs
  - https://avogadro.cc/install/
  - https://github.com/OpenChemistry/avogadrolibs/releases
assets:
  - path: ./assets/icon.png
    source: https://raw.githubusercontent.com/OpenChemistry/avogadroapp/master/avogadro/icons/AppIcon.icns
    credit: "Avogadro and Open Chemistry contributors"
    license: "BSD-3-Clause; upstream project asset, trademarks retained"
---

Build, edit, and inspect molecules and materials in 3D when teaching chemistry or modeling structures. You can edit internal coordinates in the Z-matrix editor using constraints, dummy atoms for linear molecules, and drag-and-drop atom reordering. Input generators also write Z-matrix coordinates. Building tools include an initial polymer builder, D-amino acids in the peptide builder, and fractional supercells. You can edit distances, angles, and dihedrals inside the Measure tool.

Optimization uses the ABC-FIRE method with a hybrid mode enabled by default for Optimize and AutoOpt. You can recalculate energies and forces in batches across conformers or frames, and plot geometry parameters, velocities, and temperature. Avogadro reads large ORCA files, CIF files with space group perception, and PDB biological assemblies tested to about one million atoms. Property tables keep custom atom, bond, residue, and conformer data editable. Each optimization or scan step can now have its own vibrations. Avogadro can also generate displaced geometries and read ORCA symmetry labels.

Camera controls include virtual trackball rotation, keyboard rotation shortcuts, and click-and-drag atom focusing. A JSON-RPC interface automates selection, measurement, force fields, constraints, symmetry, spectra, colors, and hydrogens, while the `avogadro.connect` Python module lists available commands. Python plugins extend the app with extra tools.

Apple silicon and Intel builds are published on the avogadrolibs releases page. Nightly builds and a source-build guide are also available. It replaces Avogadro 1.x, which is unsupported.
