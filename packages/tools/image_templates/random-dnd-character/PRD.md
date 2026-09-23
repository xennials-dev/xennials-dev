# PRD: Random DND Character Generator

## Overview
Generate complete tabletop D&D 5e / Pathfinder hero and NPC character concept portraits accompanied by rolled core ability scores (STR, DEX, CON, INT, WIS, CHA), race, class, alignment, inventory gear, and background lore.

## Architecture
- **Port Allocation**: Backend 8044, Frontend 3045
- **Backend**: FastAPI + Pydantic + local 5e stat roller engine + local Ollama/LM Studio diffusion proxy with fantasy parchment heraldic hero portrait vector/raster synthesis.
- **Frontend**: React + TypeScript + Fantasy Tavern Dark Luxury UI + "Roll Random Hero" 1-click generator + Race/Class overrides + Stat block display + 1-Click SVG/PNG Export & Character Sheet copy.
- **Air-Gapped Guarantee**: 100% functional without external internet access.
