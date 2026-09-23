# PRD: Image Combiner & Stitcher

## Overview
Image Combiner merges multiple images side-by-side (horizontal), stacked (vertical), or in a 2x2 grid collage. It provides instant real-time canvas preview, customizable gutter spacing, frame padding, background color choice, and high-performance FastAPI Pillow stitching.

## Key Features
- Combine 2 to 6 images in horizontal, vertical, or grid layout
- Auto-normalize height (for horizontal) or width (for vertical)
- Configurable gap/spacing and outer margin
- Customizable canvas background fill color
- Real-time client-side rendering + server-side Pillow stitching fallback
- 1-click lossless PNG export

## Ports
- Backend: 8057
- Frontend: 3058
