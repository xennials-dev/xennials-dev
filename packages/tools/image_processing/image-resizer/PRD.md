# PRD: Image Resizer

## Overview
Resize single and batch images with multiple dimension strategies (Fit/Contain, Fill/Crop, Exact Dimensions, Percentage Scale, Social Media Presets) with bicubic/Lanczos high-quality resampling in browser.

## Architecture
- **Port Allocation**: Backend 8051, Frontend 3052
- **Backend**: FastAPI + Pydantic + Pillow Lanczos resampling processor with base64 response.
- **Frontend**: React + TypeScript + Dark Luxury Resizing Lab UI + Aspect Ratio lock toggle + Social Media presets (Instagram Square 1080x1080, Story 1080x1920, YouTube Thumb 1280x720, Twitter Header 1500x500) + Percentage scale buttons (25%, 50%, 75%, 200%) + 1-Click PNG/JPEG Export.
- **Air-Gapped Guarantee**: 100% functional without external internet access.
