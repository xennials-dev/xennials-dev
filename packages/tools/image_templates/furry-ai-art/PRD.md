# PRD: Furry AI Art Generator

## Overview
Transform text descriptions into expressive, highly detailed anthropomorphic (furry / anthro) character art, avatar ref sheets, and fantasy portraits across diverse species (Canine/Wolf, Feline/Fox, Dragon/Scalie, Avian, Protogen/Cyborg).

## Architecture
- **Port Allocation**: Backend 8043, Frontend 3044
- **Backend**: FastAPI + Pydantic + local Ollama/LM Studio diffusion proxy with local expressive anthro character vector/raster synthesis.
- **Frontend**: React + TypeScript + Anthro Studio Dark Luxury UI + Species selector + Fur/Scales/Feathers pattern & hue options + Expression & Outfit controls + 1-Click SVG/PNG Export.
- **Air-Gapped Guarantee**: 100% functional without external internet access.
