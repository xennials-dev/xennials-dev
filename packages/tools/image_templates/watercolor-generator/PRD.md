# PRD: Watercolor Generator

## Overview
Create ethereal watercolor-style paintings with soft pigment bleeding, cold-press paper grain textures, translucent paint washes, and delicate wet-on-wet watercolor blooming.

## Architecture
- **Port Allocation**: Backend 8038, Frontend 3039
- **Backend**: FastAPI + Pydantic + local Ollama/LM Studio diffusion proxy with local multi-layered watercolor wash SVG synthesis.
- **Frontend**: React + TypeScript + Artisan Watercolor Studio Dark Luxury UI + Pigment dilution & Paper grain texture controls + 1-Click SVG/PNG Export.
- **Air-Gapped Guarantee**: 100% functional without external internet access.
