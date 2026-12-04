---
name: "ArtCraft"
summary: "Generates images, video and 3D assets from prompts with hosted AI models, using a 2D canvas and a 3D scene to stage each shot."
category: "AI"
tags:
  - image-generation
  - video-generation
  - ai
  - 3d
  - cross-platform
alternativeTo: ["midjourney"]
repository: "https://github.com/storytold/artcraft"
website: "https://getartcraft.com/"
license: "MIT OR Apache-2.0"
licenseUrl: "https://github.com/storytold/artcraft/blob/main/LICENSE-MIT"
download: "https://github.com/storytold/artcraft/releases/latest"
macos: "10.13"
arch: both
notarized: true
freeDownload: true
homebrew: "artcraft"
featured: false
added: "2026-12-04"
verified: "2026-12-04"
sources:
  - "https://github.com/storytold/artcraft"
  - "https://github.com/storytold/artcraft/blob/main/LICENSE-MIT"
  - "https://github.com/storytold/artcraft/blob/main/LICENSE-APACHE"
  - "https://github.com/storytold/artcraft/releases/tag/artcraft-v0.41.1"
  - "https://github.com/storytold/artcraft/blob/main/ROADMAP.md"
  - "https://getartcraft.com/"
  - "https://getartcraft.com/pricing"
assets:
  - path: ./assets/icon.png
    source: https://github.com/storytold/artcraft/blob/main/crates/desktop/artcraft/icons/icon.icns
    credit: ArtCraft Team
    license: Trademark of the ArtCraft Team; not covered by the MIT OR Apache-2.0 code license
icon: ./assets/icon.png
---

ArtCraft sends prompts to hosted AI models and gives you visual tools to steer what comes back. You can type a prompt and get images, or set up the shot first: pose a mannequin, kitbash a set from 3D assets, place the camera, then generate from that layout. Results can be edited with masks and inpainting, animated into video, or turned into 3D meshes to place back in the scene.

None of the generation happens on your Mac. Most models run on ArtCraft's own hosted service, which bills through credits on an ArtCraft account, sold as subscriptions or one-time packs. That service covers image models such as FLUX, Seedream, GPT Image and Nano Banana, video models such as Kling, Veo and Seedance, Suno for music, and several image-to-3D services. You can also sign in to your own Midjourney, Sora, Grok or World Labs account inside the app and generate through it.

Midjourney turns a prompt into pictures on its own website. ArtCraft can call Midjourney as one provider among many, and its 3D staging decides the composition and camera angle before any picture is made. The app's code is open source; the models it calls are not, and an internet connection is needed for every generation.

- 2D compositing with image layers, background removal and drawing tools.
- 3D compositing that puts backdrops, foregrounds and props at different depths.
- Image to location, for shooting several angles inside one consistent room.
- Character identity transfer, which uses a posed mannequin to place and pose a character.

Cutting the dependence on ArtCraft's hosted services is a stated goal on the project's 2026 roadmap.

Version 0.41.1 is a universal app for Apple silicon and Intel Macs on macOS 10.13 or later, signed and notarized.
