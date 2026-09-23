# PRD: Image Invert

## Overview
Invert image colors (photo negative / X-ray / darkroom inverted color transformation) in browser with client-side canvas processing and server-side pillow batch processing capabilities.

## Architecture
- **Port Allocation**: Backend 8045, Frontend 3046
- **Backend**: FastAPI + Pydantic + Pillow image color inversion endpoint with base64 response.
- **Frontend**: React + TypeScript + Dark Luxury Photo Lab UI + Drag-and-drop image upload + Instant client-side canvas preview + Inversion modes (RGB negative, Invert Lightness only, Solarize effect) + 1-Click PNG/JPEG Export.
- **Air-Gapped Guarantee**: 100% functional without external internet access.
