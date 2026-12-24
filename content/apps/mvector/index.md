---
name: "mVECTOR"
summary: "Traces bitmap images into SVG, PDF, EPS or DXF vector files on your Mac."
category: "Design"
tags: ["vectorization", "svg", "image-tracing", "background-removal", "cnc"]
repository: "https://github.com/starbudweiser/mVECTOR"
website: "https://github.com/starbudweiser/mVECTOR"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mVECTOR/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mVECTOR/releases/latest"
macos: "13"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-23"
verified: "2026-12-23"
sources: ["https://github.com/starbudweiser/mVECTOR", "https://github.com/starbudweiser/mVECTOR/blob/main/LICENSE", "https://github.com/starbudweiser/mVECTOR/releases/tag/v1.0.0", "https://github.com/starbudweiser/mVECTOR/blob/main/README.md"]
screenshots: []
assets: [{"path": "./assets/icon.png", "source": "https://github.com/starbudweiser/mVECTOR/releases/download/v1.0.0/mVECTOR.zip", "credit": "mVECTOR authors", "license": "MIT (mVECTOR repository)"}]
icon: ./assets/icon.png
---

mVECTOR turns a bitmap picture into vector shapes. Drop in a PNG, JPEG, HEIC, PSD, PDF or another image, or paste from the clipboard, pick what to keep and export the result as SVG, PDF, EPS or DXF.

You can work on the whole image or isolate part of it with a rectangle, a free lasso, a color wand or clicks on the subject. Background removal has simple modes for flat colors and text, plus ONNX models that run locally after you download them in Settings. One of those models, RMBG-1.4, is limited to non-commercial use.

Four tracing engines suit different material:

- DeepCurve Pro for color art with shared edges and no gaps;
- VTracer for dense color illustrations;
- Potrace for black and white logos and lettering;
- a centerline mode for line drawings, engraving and laser cutting.

Several files can be processed in a batch, with undo and redo for your edits. Tracing happens on your Mac. An optional redraw of photographed logos uses Gemini instead: it needs your own API key and sends a request only when you click the button.

The downloadable release is for Apple silicon Macs with macOS 13 or later, and it is notarized. The interface is in French, English, Spanish and Italian.
