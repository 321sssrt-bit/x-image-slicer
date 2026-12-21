# <img src="extension/icons/icon-128.png" width="36" height="36" align="top" alt="X Image Slicer icon" /> X Image Slicer

> **Stop slicing panoramas in Photoshop, exporting 20 files, fighting scrambled upload order, and hitting X's 5MB file limit.**  
> A 100% client-side Chrome / Edge extension built for X (Twitter) horizontal multi-image carousels: split up to **500MP** panoramas via **Equal or Free Split** into **2–20 seamless slices**, preview **X carousel crop warnings**, and auto-fill them directly into the post composer.

[![CI](https://github.com/321sssrt-bit/x-image-slicer/actions/workflows/ci.yml/badge.svg)](https://github.com/321sssrt-bit/x-image-slicer/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Manifest V3](https://img.shields.io/badge/Chrome%20%2F%20Edge-Manifest%20V3-success)](extension/manifest.json)

[🇨🇳 简体中文 (README.zh-CN.md)](README.zh-CN.md) | **English** | [Main README](README.md) | [Privacy Policy](PRIVACY.md)

<p align="center">
  <img src="docs/demo.gif" width="820" alt="X Image Slicer v0.1.2 Demo: native scissors button, compact modal 1x5 centered composition and 1x20 cloud-sea sunset carousel" />
</p>

## 📸 UI Showcase

### Native Scissors Entry & Single-Line Ready Strip
`24×24px` scissors icon sits cleanly beside X's Post button, aligned with the counter ring & `+` button, with a sleek one-line ready notice:

<p align="center">
  <img src="docs/ui-composer.png" width="600" alt="X composer scissors button and compact ready banner" />
</p>

### Compact X-Styled Modal & Direct Divider Merge
Fixed-size 3-band compact modal with zero jump between empty/preview/merged states; click any `×` seam to merge or `＋` to split back:

<p align="center">
  <img src="docs/ui-merged.png" width="760" alt="Compact X-styled modal with merged slices preview" />
</p>

---

## 🔥 Why X Image Slicer?

| Pain Point | Traditional Workflow (PS / Web Splitters) | **X Image Slicer** |
| :--- | :--- | :--- |
| **Workflow** | Open external app → slice → export ZIP → unzip → select files on X | **Native scissors button beside Post**: pick a file or **slice an already-attached image in-place** |
| **Split Flexibility** | Rigid equal slices cut wide subjects in half | **Direct Merge & Unmerge**: no mode toggle needed—click or keyboard-**merge / unmerge** dividers, re-slicing losslessly from original |
| **X Carousel Cropping** | Discover too late that wide slices get side-cropped in X's carousel | **X Web Carousel Crop Hints**: highlights cropped edges & percentage per slice, with one-click **Fix to Uncropped** |
| **60MP–500MP Raw Photos** | Downscales whole image first (losing detail) or fails X's 5MB per-image limit | **500MP Engine**: slices in original coordinates first, then optimizes **per slice (≤4096px & ≤4.5MB)** |
| **Upload Ordering** | Selecting 8–20 files manually often scrambles order or drops a slice | **Auto-injects left-to-right** (reading-order aware for X's 4-photo 2×2 grid) with upload & order verification |
| **Right-Edge Pixel Loss** | Naive integer division drops trailing pixels at the right edge | **Cumulative pixel boundary math** (`≤1px` remainder distribution) covers **100% of full width** |
| **Privacy & Control** | Web tools upload your photos or ask for account tokens | **100% local in browser memory**, preserves draft text/hashtags, **never auto-clicks Post** |

---

## ✨ Key Features

- 🧩 **Zero-Context-Switch & In-Composer Slicing**: Lives right inside the X post composer toolbar. Pick a local photo or **directly split and replace a single image already pasted/dragged into the composer**, while shielding X page keyboard shortcuts inside the modal.
- ✂️ **Compact X-Styled Modal (Direct Merge & Unmerge)**: `24×24px` scissors icon button sits cleanly beside X's Post button and adapts to Light / Dim / Lights Out themes; click or use the keyboard on any divider to **merge adjacent slices, unmerge along original dividers, or clear merges**—always re-slicing from original coordinates with no mode switch required.
- 📐 **X Web Carousel Crop Hints & One-Click Fix**: Models X web's actual multi-image carousel sizing in the preview, marking side-cropped regions and approximate crop percentage—plus a one-click **"调整为不裁边" (Fix to Uncropped)** button.
- 🚀 **500MP Large-Image Engine (Slice First, Optimize Per-Slice)**: Handles medium-format 100MP–400MP pixel-shift photos effortlessly (`8958×6710` 60MP photo sliced in **0.8s**, 101.8MP photo into 8 slices in **0.75s**). Slices in original coordinates before optimizing each slice to `≤4096px` and `≤4.5MB`—preferring lossless PNG (preserving transparency) or `0.90` high-grade JPEG.
- 🎯 **5 / 8 / 20 Golden Presets & Compact True-Aspect Preview**: Opens at `8` slices by default with one-click **5 / 8 / 20** presets in the footer (adjustable from `2` to `20`), showing a cohesive true-aspect preview strip with per-slice pixel & size tooltips.
- 📝 **Draft Protection & Smart Upload Verification**: Preserves existing text, emojis, `#hashtags`, and `@mentions`; ignores unrelated character-counter progress rings, verifies X's 4-photo 2×2 grid in reading order, auto-closes the modal once all slices are ready, and writes verification status back to the composer.
- 🔒 **100% Client-Side & Zero Storage**: Runs entirely in local memory with zero network requests, zero telemetry, and no `storage` permission; never clicks Post/Publish on your behalf.

---

## 🎬 Live Demos: Golden Presets in Action

### `1×5` Centered Subject (City Dusk)
**Default 8 → 1-Click 5 Slices**: Places the glowing golden landmark dead-center in Slice #3

<p align="center">
  <img src="docs/slice-5.gif" width="720" alt="1x5 City Dusk Slicing Demo" />
</p>

### `1×20` Full-Limit Scroll (Sunset Cloud Sea)
**Fills X's 20-Image Limit**: Seamless scroll from deep twilight indigo to golden sunset

<p align="center">
  <img src="docs/slice-20.gif" width="720" alt="1x20 Sunset Cloud Sea Slicing Demo" />
</p>

### 💡 Quick Reference: Recommended Slice Counts

| Preset | Layout | Best For & Visual Effect |
| :---: | :---: | :--- |
| **5 Slices** | `1×5` | **Architecture & Centered Subjects**: Odd slice count puts your hero subject right in the center slice (#3) with generous card width. |
| **8 Slices** (Default) | `1×8` | **Panoramas & Wide Photography**: Balanced card width and smooth carousel pacing. |
| **20 Slices** (Max) | `1×20` | **Ultra-Wide Scrolls & 500MP Art**: Maxes out X's 20-image per-post limit for an immersive cinematic scroll. |

---

## 🚀 Quick Install (Chrome / Edge)

1. Download the latest `x-image-slicer-v*.zip` from [Releases](https://github.com/321sssrt-bit/x-image-slicer/releases) and extract it (or `git clone` this repository).
2. Navigate to your browser extensions page (`chrome://extensions` or `edge://extensions`) and enable **Developer mode**.
3. Click **Load unpacked** and select the extracted folder (or the [`extension`](extension) directory if cloned from source).
4. Visit [x.com](https://x.com) and click the **scissors icon** beside the Post button in the composer toolbar.

---

## 🧪 Development, Testing & Packaging

Prerequisites: Node.js ≥ 18.

```bash
npm install
npx playwright install chromium
npm test      # Run all 32 Playwright E2E test cases
npm run pack  # Build clean release bundle dist/x-image-slicer-v0.1.2.zip
```

---

## 📄 License & Disclaimer

- Open-source under the [MIT License](LICENSE). See [PRIVACY.md](PRIVACY.md) for privacy details.
- Independent third-party project, not affiliated with or endorsed by X Corp.
