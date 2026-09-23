# PRD: Color Palette Extractor

## Overview
Color Palette extracts the dominant color swatches, accent tones, and harmonious palettes from any uploaded graphic or photograph using median-cut quantization and K-means clustering. Features 1-click HEX/RGB/HSL copying, CSS snippet generation, and exportable ASE/JSON palette files.

## Key Features
- Extract 4 to 12 dominant color swatches
- Real-time client-side quantization + FastAPI Pillow/NumPy server clustering
- 1-click copy for HEX (#FFFFFF), RGB, and HSL values
- Visual lightness & saturation breakdown
- Export palette as JSON, CSS Variables (:root { ... }), or Tailwind theme snippet
- Air-gapped, zero-cloud privacy architecture

## Ports
- Backend: 8056
- Frontend: 3057
