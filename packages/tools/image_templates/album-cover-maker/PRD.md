# PRD: Album Cover Maker

## Overview
Design eye-catching, streaming-ready (Spotify / Apple Music 3000x3000px square format) album covers, vinyl record artwork, and single cover concepts with custom typography, parental advisory badges, grain/vignette overlays, and genre aesthetics (Synthwave, Dark Ambient, Hip-Hop, Indie Rock, Techno).

## Architecture
- **Port Allocation**: Backend 8037, Frontend 3038
- **Backend**: FastAPI + Pydantic + local Ollama/LM Studio diffusion proxy with local high-resolution square album cover vector/raster synthesis.
- **Frontend**: React + TypeScript + Luxury Studio Audio UI + Typography inputs (Artist Name, Album Title) + Genre presets + Parental Advisory toggle + Vinyl texture toggle + 1-Click SVG/PNG Export.
- **Air-Gapped Guarantee**: 100% functional without external internet access.
