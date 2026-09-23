# Product Requirements Document (PRD)
## Tool #28: Street-Style Graffiti Generator

### 1. Overview
The Street-Style Graffiti Generator synthesizes authentic urban graffiti murals, wildstyle interlocking lettering, throw-up bubble tags, stencil street art (Banksy style), and drip paint wall murals on local hardware.

### 2. Architecture & Tech Stack
- **Frontend:** React + TypeScript with dark luxury UI, graffiti style selectors (Wildstyle Complex, Bubble Throw-Up, Stencil Street Art, Chicano Calligraffiti, 3D Block Burner), aerosol wall backgrounds (Brick, Subway Train, Weathered Concrete, Corrugated Metal), and air-gapped security indicators.
- **Backend:** FastAPI (Python 3.11) with Pydantic validation and local aerosol diffusion engine.
- **AI Engine:** Local Diffusers / SDXL / Ollama with urban street art prompt engineering and realistic aerosol spray drip simulation.
- **Containerization:** Docker & Docker Compose on backend port `8027` and frontend port `3028`.

### 3. Key Features
- **Graffiti Typography:** Wildstyle with arrows & bevels, Bubble Throw-up with thick outlines, Stencil spray art, Sharp Calligraffiti tags.
- **Urban Canvases:** Gritty New York Red Brick, NYC Subway Car Stainless Steel, Cracked Alley Concrete, Industrial Corrugated Sheet.
- **Spray FX:** Paint drips, overspray splatter dust, drop shadows, highlights.
- **Air-Gapped Privacy:** Zero remote telemetry.
