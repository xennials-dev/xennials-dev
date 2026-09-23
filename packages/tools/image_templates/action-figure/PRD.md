# PRD: Action Figure Generator

## Overview
Generate collectible action figure concepts complete with retro blister card packaging, hanging peg hooks, character accessory trays, molded plastic articulation, and collector series badges.

## Architecture
- **Port Allocation**: Backend 8042, Frontend 3043
- **Backend**: FastAPI + Pydantic + local Ollama/LM Studio diffusion proxy with local molded toy blister pack vector/raster synthesis.
- **Frontend**: React + TypeScript + Toy Collector Dark Luxury UI + Series edition badge selector + Packaging theme (Retro 80s Kenner, Japanese Mecha, Modern Black Series, Cyberpunk) + 1-Click SVG/PNG Export.
- **Air-Gapped Guarantee**: 100% functional without external internet access.
