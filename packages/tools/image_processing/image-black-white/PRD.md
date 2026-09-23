# PRD: Image Black White

## Overview
Threshold images to pure 1-bit binary black and white (no gray intermediate values) for screen printing, stenciling, vinyl plotter cutting, laser engraving, and comic book inking.

## Architecture
- **Port Allocation**: Backend 8047, Frontend 3048
- **Backend**: FastAPI + Pydantic + Pillow Otsu/manual thresholding processor with base64 response.
- **Frontend**: React + TypeScript + High-Contrast Dark Luxury UI + Live Threshold slider (0-255) + Floyd-Steinberg Dithering toggle + Invert B&W toggle + 1-Click PNG/SVG Export.
- **Air-Gapped Guarantee**: 100% functional without external internet access.
