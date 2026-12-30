# Anatoma — Interactive Musculoskeletal Study Web App

A zero-build, mobile- and desktop-compatible anatomy study web app built with HTML, CSS, vanilla JavaScript, and a multi-layer interactive SVG atlas.

## What's Included
- **81 interactive muscles** across Anterior and Posterior full-body views:
  - **All 39 lower-extremity muscles** extracted verbatim from *Muscles 2.pdf* by Dr. Razaan Ahmed Cittana (Gluteal, Anterior/Medial/Posterior Thigh, Anterior/Lateral/Posterior Leg) with Origin, Insertion, Innervation, Function, and clinical study pearls.
  - **24 upper-extremity muscles** (Shoulder/Rotator Cuff, Upper Arm, Anterior Forearm Flexors, Posterior Forearm Extensors).
  - **18 trunk, back, head & neck muscles**.
- **Anatomically proportioned skeleton + 3 muscle depth layers** (`Superficial`, `Intermediate`, `Deep`) with tendons/aponeuroses, directional muscle fiber striations, and Cutaway default view (superficial on left, deep on right).
- **Stacked Muscle Explorer**: Tapping any stacked muscle zooms into that region, peels away covering superficial layers as dashed ghost outlines so the selected muscle sits visibly unobstructed, and lists every muscle in the stack from **Superficial → Deep → Bone** with stepper buttons (`↑ More Superficial` / `↓ Peel Deeper`).
- **Spotter Quiz Mode**: Choose an area (e.g., *Lower Extremity (Muscles 2 PDF)*, *Arm, Shoulder & Forearm*, *Forearm Only*, *Gluteal*, *Thigh*, *Lower Leg*, etc.). An animated arrow points directly at a muscle, automatically exposes deeper layers if needed, and rotates between **Name, Origin, Insertion, Innervation, and Function** on every turn with deduplicated multiple-choice options or flashcard recall.
- **Reference Plates Viewer**: Inspect all 4 uploaded reference images with click-to-zoom (automatically hidden during Quiz mode).
- **Mobile & Desktop Ready**: Pinch-to-zoom, drag pan, mouse-wheel zoom, region quick-zoom pills, responsive mobile bottom sheet (canvas auto-centers targets above the sheet), keyboard shortcuts (`1`–`4`, `H`, `Enter`/`Space`), and Dark/Light theme toggle.

## Quick Start

### Option 1: Open directly
Double-click `index.html` in your browser (works offline via `file://`).

### Option 2: Run locally (recommended for testing on phone/tablet over Wi-Fi)
```bash
cd /Users/haruv/AnatomyApp
python3 -m http.server 8000
```
- Desktop: open `http://localhost:8000`
- Phone (same Wi-Fi): open `http://<your-mac-ip>:8000`

## Verification
Run the automated data, SVG path integrity, and quiz stress-test suite with macOS built-in JavaScriptCore:
```bash
/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc scripts/verify.js
```
