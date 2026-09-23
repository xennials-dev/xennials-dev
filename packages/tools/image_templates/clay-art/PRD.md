# PRD: Clay Art Generator

## Overview
Generate playful clay-style (claymation / stop-motion / plasticine) characters, avatars, and miniature scenes with tactile textures, soft lighting, and fingerprint-like handcrafted details.

## Architecture
- **Port Allocation**: Backend 8034, Frontend 3035
- **Backend**: FastAPI + Pydantic + local Ollama/LM Studio diffusion proxy with local 3D clay shaded SVG/canvas synthesis.
- **Frontend**: React + TypeScript + Claymorphism Dark Luxury UI + tactile controls (Clay Softness, Finish/Gloss, Color Scheme, Lighting Angle) + 1-Click SVG/PNG Export.
- **Air-Gapped Guarantee**: 100% functional without external internet access.
