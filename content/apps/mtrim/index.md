---
name: "mTRIM"
summary: "Removes silences, filler words and bad takes on your Mac, then exports a timeline for Final Cut Pro, Resolve or Premiere Pro."
category: "Media"
tags: ["video-editing", "silence-removal", "transcription", "final-cut-pro", "davinci-resolve", "premiere-pro"]
alternativeTo:
  - descript
repository: "https://github.com/starbudweiser/mTRIM"
website: "https://starbudweiser.github.io/wshowcase/#mTRIM"
license: "MIT"
licenseUrl: "https://github.com/starbudweiser/mTRIM/blob/main/LICENSE"
download: "https://github.com/starbudweiser/mTRIM/releases/latest"
macos: "14"
arch: apple-silicon
notarized: true
freeDownload: true
featured: false
added: "2026-12-17"
verified: "2026-12-17"
sources: ["https://github.com/starbudweiser/mTRIM", "https://github.com/starbudweiser/mTRIM/blob/main/LICENSE", "https://github.com/starbudweiser/mTRIM/blob/main/THIRD_PARTY_LICENSES.md", "https://github.com/starbudweiser/mTRIM/releases/tag/v1.2.1", "https://github.com/starbudweiser/mTRIM/blob/main/README.md"]
screenshots: [{"src": "./assets/screenshot.png", "alt": "The mTRIM window in dark mode, with a video preview, silence and filler word settings on the right, a waveform with 11 silences and 2 filler words marked for cutting, a total of 10 seconds removed and an Export for Final Cut button.", "source": "https://github.com/starbudweiser/mTRIM/blob/openmacapps/docs/screenshot.png", "credit": "mTRIM authors"}]
assets: [{"path": "./assets/screenshot.png", "source": "https://github.com/starbudweiser/mTRIM/blob/openmacapps/docs/screenshot.png", "credit": "mTRIM authors", "license": "MIT (mTRIM repository); demo clip generated with ffmpeg and macOS speech synthesis"}, {"path": "./assets/icon.png", "source": "https://github.com/starbudweiser/mTRIM/releases/download/v1.2.1/mTRIM-1.2.1-macOS-arm64.zip", "credit": "mTRIM authors", "license": "MIT; upstream app icon, trademarks retained"}]
icon: ./assets/icon.png
---

mTRIM cuts the dead parts out of talking-head recordings without sending anything off your Mac. It measures the sound level every 25 milliseconds against the background noise, and sliders for the threshold in decibels, the minimum duration and the breath kept on each side update the result immediately.

Filler words and failed takes are found in a transcript made on the device, either with the Apple speech engine or, optionally, a local Whisper through `whisper-cli`. Configurable chips mark the fillers, and a click in the text restores or re-cuts a passage. Descript also cuts video through its transcript, as a complete editor; mTRIM makes the cuts and hands the timeline to the editor you already use. For recordings with several cameras, tracks are synced by audio cross-correlation around a master track.

A preview plays with the cuts skipped. K keeps a segment, X cuts it and the arrow keys step frame by frame. The result leaves as a non-destructive FCPXML 1.11 timeline for Final Cut Pro and DaVinci Resolve, or an XMEML file for Adobe Premiere Pro. It can also be an assembled video or audio file, encoded through FFmpeg with VideoToolbox as H.264, HEVC, ProRes 422 or PCM WAV. Your original files are never modified. The bundled FFmpeg is an LGPL build, and its license texts are in the repository.

The release requires macOS 14 on an Apple silicon Mac and is notarized. It is inspired by Benjamin Code's AutoTrim and not affiliated with its authors. The interface is in French, English, Spanish and Italian.
