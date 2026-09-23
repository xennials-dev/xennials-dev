# PRD: Image Outline Generator

## Overview
Image Outline extracts high-contrast edge boundaries and line-art silhouettes from uploaded photos using Sobel and Laplacian edge convolution kernels, with real-time browser canvas rendering, customizable outline thickness, sketch invert modes, and FastAPI Pillow/NumPy server processing.

## Key Features
- Instant edge detection (Sobel, FIND_EDGES, or Laplacian contours)
- Invert mode (black outline on white canvas or glowing neon outline on dark canvas)
- Adjustable edge sensitivity/threshold and line thickness
- 1-click PNG/SVG edge export
- Local privacy-first air-gapped computation

## Ports
- Backend: 8054
- Frontend: 3055
