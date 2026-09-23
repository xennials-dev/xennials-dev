# PRD: Car Generator

## Overview
Generate high-fidelity automotive concept art, from exotic hypercars and vintage muscle classics to cyberpunk aerodynamic racers and futuristic electric hover vehicles with studio lighting reflections.

## Architecture
- **Port Allocation**: Backend 8041, Frontend 3042
- **Backend**: FastAPI + Pydantic + local Ollama/LM Studio diffusion proxy with local sleek automotive vector/raster concept synthesis.
- **Frontend**: React + TypeScript + Automotive Studio Dark Luxury UI + Vehicle Class selector (Hypercar, Muscle, Cyber Hover, Offroad 4x4) + Finish & Paint options (Liquid Metallic, Matte Carbon, Iridescent Pearl) + Studio Lighting controls + 1-Click SVG/PNG Export.
- **Air-Gapped Guarantee**: 100% functional without external internet access.
