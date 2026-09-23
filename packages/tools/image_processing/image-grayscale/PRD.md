# PRD: Image Grayscale

## Overview
Convert color images to artistic, high-contrast monochrome and grayscale with diverse tonal curve presets (Luminance Rec.709, Classic Silver Gelatin, High-Contrast Film Noir, Charcoal, Warm Sepia Toned).

## Architecture
- **Port Allocation**: Backend 8046, Frontend 3047
- **Backend**: FastAPI + Pydantic + Pillow monochrome matrix processing with base64 response.
- **Frontend**: React + TypeScript + Monochrome Dark Luxury UI + Drag-and-drop image upload + Instant client-side canvas preview + Grayscale method selectors (Standard Luma, High-Contrast Noir, Sepia Tint, Vintage Silver) + 1-Click PNG/JPEG Export.
- **Air-Gapped Guarantee**: 100% functional without external internet access.
