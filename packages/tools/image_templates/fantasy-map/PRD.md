# Product Requirements Document (PRD)
## Tool #32: Fantasy Map Generator

### 1. Overview
The Fantasy Map Generator synthesizes antique cartographic world maps, regional parchment battle maps, island archipelago charts, and Tolkien-style overland fantasy realm maps for tabletop RPGs (D&D) and fantasy worldbuilding.

### 2. Architecture & Tech Stack
- **Frontend:** React + TypeScript with dark luxury UI, cartographic style selectors (Tolkien Aged Parchment, Colorful D&D Regional, Antique Nautical Chart, Grimdark War Map), world feature toggles (Mountain Ranges, Deep Forests, Winding Rivers, Fortified Kingdoms, Sea Monsters), compass rose, and air-gapped security indicators.
- **Backend:** FastAPI (Python 3.11) with Pydantic validation and local cartography diffusion engine.
- **AI Engine:** Local Diffusers / SDXL / Ollama with vintage cartography prompt synthesis.
- **Containerization:** Docker & Docker Compose on backend port `8031` and frontend port `3032`.

### 3. Key Features
- **Cartography Styles:** Middle-Earth Hand-Drawn Ink, Vintage 17th Century Maritime Chart, Detailed Regional Campaign Map, Mystical Leyline Chart.
- **Geography Features:** Mountain ridges with hatching, river deltas, archipelago coastlines, banner typography.
- **Cartographic Accents:** 16-point Compass Rose, sea leviathans, nautical rhumb lines, ornate border scale.
- **Air-Gapped Privacy:** Zero leakage of custom campaign lore or unreleased fantasy novels.
