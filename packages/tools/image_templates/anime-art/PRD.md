# PRD: Anime Art Generator

## Overview
Generate expressive, high-detail anime illustrations and scene concepts from text prompts with customizable art epochs (90s Retro Cel, Modern Shonen, Makoto Shinkai Cinematic, Kyoto Animation Slice-of-Life, Cyberpunk Mecha).

## Architecture
- **Port Allocation**: Backend 8036, Frontend 3037
- **Backend**: FastAPI + Pydantic + local Ollama/LM Studio diffusion proxy with local high-detail anime cel-shaded vector/raster illustration synthesis.
- **Frontend**: React + TypeScript + Dark Luxury Otaku Studio UI + Era & Studio Presets + Lighting/VFX controls + 1-Click SVG/PNG Export.
- **Air-Gapped Guarantee**: 100% functional without external internet access.
