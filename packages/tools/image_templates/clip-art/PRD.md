# PRD: Clip Art Generator

## Overview
Generate clean, isolated, transparent/vector-style clip art illustrations for presentations, icons, stickers, marketing assets, and educational graphics.

## Architecture
- **Port Allocation**: Backend 8033, Frontend 3034
- **Backend**: FastAPI + Pydantic + local Ollama/LM Studio diffusion proxy with local vector SVG clip art synthesis.
- **Frontend**: React + TypeScript + Dark Luxury Glassmorphism UI + download options (SVG/PNG) + background color switcher (transparent, dark, light) + preset subject categories.
- **Air-Gapped Guarantee**: 100% functional without external internet access.
