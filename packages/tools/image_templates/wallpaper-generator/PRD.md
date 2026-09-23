# PRD: Wallpaper Generator

## Overview
Generate ultra-high-resolution wallpapers tailored for Desktop (16:9 4K / Ultrawide 21:9) and Mobile (9:16 OLED / AMOLED Pure Black) displays with abstract fluid 3D ribbons, minimalist landscapes, neon cyber vistas, and space nebulas.

## Architecture
- **Port Allocation**: Backend 8039, Frontend 3040
- **Backend**: FastAPI + Pydantic + local Ollama/LM Studio diffusion proxy with local responsive multi-aspect ratio wallpaper vector/raster synthesis.
- **Frontend**: React + TypeScript + OLED Dark Luxury UI + Aspect Ratio toggles (Desktop 16:9, Mobile 9:16, Ultrawide 21:9) + Resolution presets (4K UHD, QHD, FHD) + 1-Click SVG/PNG Export.
- **Air-Gapped Guarantee**: 100% functional without external internet access.
