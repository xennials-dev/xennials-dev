# PRD: Image Splitter

## Overview
Image Splitter slices an uploaded image into an N x M grid (rows x columns) of individual tile images, with instant client-side canvas preview, zip download of all sliced tiles, and high-performance server-side FastAPI slicing fallback.

## Key Features
- Upload any image format (PNG, JPG, WEBP)
- Customizable grid dimensions: rows (1-10) and columns (1-10)
- Tile naming schema (tile_{row}_{col}.png)
- Client-side real-time interactive slicing preview
- Download individual tiles or batch download as ZIP
- FastAPI Pillow slicing endpoint with base64 encoded chunks
- Air-gapped, zero-cloud privacy architecture

## Ports
- Backend: 8053
- Frontend: 3054
